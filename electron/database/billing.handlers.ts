import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";
import { randomUUID } from "node:crypto";

import type {
  CreateBillPayload,
  AddPaymentPayload,
} from "./billing.types";

import {
  calculateBillTotals,
  getPaymentSummary,
  roundMoney,
  validateMoney,
} from "./billing.utils";

type AddBillPaymentPayload = AddPaymentPayload & {
  orderId?: string | null;
};

function convertDate(
  value: string | Date | null | undefined
): Date | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === "") return undefined;

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid payment date.");
  }

  return date;
}



function includeBillDetails() {
  return {
    customer: true,
    orders: {
      include: {
        order: {
          include: {
            items: true,
            payments: {
              orderBy: {
                paymentDate: "asc" as const,
              },
            },
          },
        },
      },
    },
    payments: {
      orderBy: {
        paymentDate: "asc" as const,
      },
    },
  };
}

function calculatePaidAmount(
  payments: Array<{ amount: number }>
) {
  return roundMoney(
    payments.reduce((sum, payment) => sum + payment.amount, 0)
  );
}

export function registerBillingHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // Get all bills for a customer.
  ipcMain.handle(
    "billing:getByCustomer",
    async (_event, customerId: string) => {
      const bills = await prisma.bill.findMany({
        where: { customerId },
        include: includeBillDetails(),
        orderBy: [
          { billDate: "desc" },
          { createdAt: "desc" },
        ],
      });

      return bills.map((bill) => {
        const paidAmount = calculatePaidAmount(bill.payments);

        return {
          ...bill,
          ...getPaymentSummary(bill.totalAmount, paidAmount),
        };
      });
    }
  );


  // Get all bills across all customers.
  ipcMain.handle(
    "billing:getAll",
    async () => {
      const bills = await prisma.bill.findMany({
        include: includeBillDetails(),
        orderBy: [
          { billDate: "desc" },
          { createdAt: "desc" },
        ],
      });

      return bills.map((bill) => {
        const paidAmount = calculatePaidAmount(bill.payments);

        return {
          ...bill,
          ...getPaymentSummary(bill.totalAmount, paidAmount),
        };
      });
    }
  );

  // Get one bill.
  ipcMain.handle(
    "billing:getById",
    async (_event, id: string) => {
      const bill = await prisma.bill.findUnique({
        where: { id },
        include: includeBillDetails(),
      });

      if (!bill) return null;

      const paidAmount = calculatePaidAmount(bill.payments);

      return {
        ...bill,
        ...getPaymentSummary(bill.totalAmount, paidAmount),
      };
    }
  );

  // Create a bill from one or more spectacle orders.
  ipcMain.handle(
    "billing:create",
    async (_event, data: CreateBillPayload) => {
      if (!data.id || !data.customerId) {
        throw new Error("Bill and customer IDs are required.");
      }

      if (
        !Array.isArray(data.orderIds) ||
        data.orderIds.length === 0
      ) {
        throw new Error("Select at least one order for the bill.");
      }

      const orderIds = [...new Set(data.orderIds)];

      if (orderIds.length !== data.orderIds.length) {
        throw new Error("Duplicate orders are not allowed.");
      }

      const additionalDiscount = roundMoney(
        data.additionalDiscount ?? 0
      );

      validateMoney(additionalDiscount, "Additional discount");

      return prisma.$transaction(async (tx) => {
        const customer = await tx.customer.findUnique({
          where: { id: data.customerId },
          select: { id: true },
        });

        if (!customer) {
          throw new Error("Customer not found.");
        }

        const orders = await tx.spectacleOrder.findMany({
          where: {
            id: { in: orderIds },
            customerId: data.customerId,
          },
          include: {
            billLink: true,
            payments: true,
          },
        });

        if (orders.length !== orderIds.length) {
          throw new Error(
            "One or more selected orders do not belong to this customer or do not exist."
          );
        }

        if (orders.some((order) => order.billLink !== null)) {
          throw new Error(
            "One or more selected orders have already been billed."
          );
        }

        if (orders.some((order) => order.status === "Cancelled")) {
          throw new Error(
            "Cancelled orders cannot be added to a bill."
          );
        }

        // Load invoice settings for this new bill.
const invoiceSettings = await tx.invoiceSettings.findUnique({
  where: { id: "default" },
});

const gstRate = invoiceSettings?.defaultGstRate ?? 0;
const billNumberPrefix =
  invoiceSettings?.billNumberPrefix?.trim() || "BILL";
const billNumberFormat =
  invoiceSettings?.billNumberFormat || "SHORT";

// Calculate the new bill totals using the saved GST rate.
const totals = calculateBillTotals(
  orders.map((order) => ({
    subtotal: order.subtotal,
    discount: order.discount,
    totalAmount: order.totalAmount,
  })),
  additionalDiscount,
  gstRate
);

// Generate a unique sequential bill number.
// Existing bill numbers are never changed.
const datePart = new Date()
  .toISOString()
  .slice(0, 10)
  .replace(/-/g, "");

const numberBase =
  billNumberFormat === "DATE"
    ? `${billNumberPrefix}-${datePart}`
    : billNumberPrefix;

const existingNumbers = await tx.bill.findMany({
  where: {
    billNumber: {
      startsWith: `${numberBase}-`,
    },
  },
  select: {
    billNumber: true,
  },
});

let highestSequence = 0;

for (const existing of existingNumbers) {
  const suffix = existing.billNumber.slice(
    numberBase.length + 1
  );

  if (/^\d+$/.test(suffix)) {
    highestSequence = Math.max(
      highestSequence,
      Number(suffix)
    );
  }
}

const billNumber =
  `${numberBase}-${String(highestSequence + 1).padStart(5, "0")}`;

        const bill = await tx.bill.create({
          data: {
            id: data.id,
            billNumber,
            customerId: data.customerId,
            billDate: new Date(),
            ...totals,
            status: "Issued",
            notes: data.notes || null,
            orders: {
              create: orders.map((order) => ({
                id: randomUUID(),
                orderId: order.id,
                orderNumberSnapshot: order.orderNumber,
                orderSubtotal: order.subtotal,
                orderDiscount: order.discount,
                orderTaxAmount: order.taxAmount,
                orderTotalAmount: order.totalAmount,
              })),
            },
          },
        });

        // Link existing order payments to this bill.
        // This reuses the same Payment records and prevents duplication.
        await tx.payment.updateMany({
          where: {
            orderId: { in: orderIds },
            billId: null,
          },
          data: {
            billId: bill.id,
          },
        });

        // Carry forward legacy advances only for orders that have
        // no Payment records at all.
        // New orders already have an advance Payment record.
        for (const order of orders) {
          if (
            order.advanceAmount > 0 &&
            order.payments.length === 0
          ) {
            await tx.payment.create({
              data: {
                id: randomUUID(),
                billId: bill.id,
                orderId: order.id,
                amount: roundMoney(order.advanceAmount),
                paymentMethod: "Not specified",
                paymentDate: order.createdAt,
                notes: `Legacy advance carried forward from order ${order.orderNumber}.`,
              },
            });
          }
        }

        const createdBill = await tx.bill.findUniqueOrThrow({
          where: { id: bill.id },
          include: includeBillDetails(),
        });

        const paidAmount = calculatePaidAmount(
          createdBill.payments
        );

        return {
          ...createdBill,
          ...getPaymentSummary(
            createdBill.totalAmount,
            paidAmount
          ),
        };
      });
    }
  );

  // Add a payment to an existing bill.
  // An optional orderId links the payment to one particular order.
  ipcMain.handle(
    "billing:addPayment",
    async (_event, data: AddBillPaymentPayload) => {
      validateMoney(data.amount, "Payment amount");

      const amount = roundMoney(data.amount);

      if (amount <= 0) {
        throw new Error("Payment amount must be greater than zero.");
      }

      if (!data.paymentMethod?.trim()) {
        throw new Error("Select a payment method.");
      }

      return prisma.$transaction(async (tx) => {
        const bill = await tx.bill.findUnique({
          where: { id: data.billId },
          include: {
            payments: true,
            orders: {
              include: {
                order: {
                  include: {
                    payments: true,
                  },
                },
              },
            },
          },
        });

        if (!bill) {
          throw new Error("Bill not found.");
        }

        if (bill.status === "Cancelled") {
          throw new Error(
            "Payments cannot be added to a cancelled bill."
          );
        }

        const paidAmount = calculatePaidAmount(bill.payments);

        const billBalance = roundMoney(
          bill.totalAmount - paidAmount
        );

        if (billBalance <= 0) {
          throw new Error("This bill is already fully paid.");
        }

        if (amount > billBalance) {
          throw new Error(
            `Payment exceeds the outstanding bill balance of ₹${billBalance.toFixed(2)}.`
          );
        }

        let linkedOrderId: string | null = null;

        if (data.orderId) {
          const billOrder = bill.orders.find(
            (entry) => entry.orderId === data.orderId
          );

          if (!billOrder) {
            throw new Error(
              "The selected order is not part of this bill."
            );
          }

          const orderPaidAmount = calculatePaidAmount(
            billOrder.order.payments
          );

          const orderBalance = roundMoney(
            billOrder.order.totalAmount - orderPaidAmount
          );

          if (orderBalance <= 0) {
            throw new Error("This order is already fully paid.");
          }

          if (amount > orderBalance) {
            throw new Error(
              `Payment exceeds this order's outstanding balance of ₹${orderBalance.toFixed(2)}.`
            );
          }

          linkedOrderId = data.orderId;
        }

        await tx.payment.create({
          data: {
            id: data.id || randomUUID(),
            billId: bill.id,
            orderId: linkedOrderId,
            amount,
            paymentMethod: data.paymentMethod.trim(),
            paymentDate:
              convertDate(data.paymentDate) ?? new Date(),
            transactionReference:
              data.transactionReference || null,
            notes: data.notes || null,
          },
        });

        const updatedBill = await tx.bill.findUniqueOrThrow({
          where: { id: bill.id },
          include: includeBillDetails(),
        });

        const updatedPaidAmount = calculatePaidAmount(
          updatedBill.payments
        );

        return {
          ...updatedBill,
          ...getPaymentSummary(
            updatedBill.totalAmount,
            updatedPaidAmount
          ),
        };
      });
    }
  );
}