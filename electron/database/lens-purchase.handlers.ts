
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";
import { randomUUID } from "node:crypto";

// -----------------------------------------------------
// TYPES
// -----------------------------------------------------

type SupplierPayload = {
  id: string;
  name: string;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  gstin?: string | null;
  notes?: string | null;
};

type UpdateSupplierPayload = {
  id: string;
} & Partial<Omit<SupplierPayload, "id">>;

type LensPurchasePayload = {
  id?: string;
  orderId: string;
  orderItemId: string;
  supplierId?: string | null;
  lensBrand?: string | null;
  lensModel?: string | null;
  lensType?: string | null;
  lensIndex?: string | null;
  lensCoating?: string | null;
  quantity?: number;
  unitCost?: number;
  expectedArrivalDate?: string | Date | null;
  notes?: string | null;
};

type UpdateLensPurchasePayload = {
  id: string;
  supplierId?: string | null;
  lensBrand?: string | null;
  lensModel?: string | null;
  lensType?: string | null;
  lensIndex?: string | null;
  lensCoating?: string | null;
  quantity?: number;
  unitCost?: number;
  expectedArrivalDate?: string | Date | null;
  receivedDate?: string | Date | null;
  notes?: string | null;
};

type CreateSupplierBillPayload = {
  supplierId: string;
  invoiceNumber: string;
  billDate: string | Date;
  dueDate?: string | Date | null;
  purchaseIds: string[];
  taxAmount?: number;
  notes?: string | null;
};

type SupplierPaymentPayload = {
  billId: string;
  amount: number;
  paymentMethod: string;
  paymentDate?: string | Date | null;
  transactionReference?: string | null;
  notes?: string | null;
};

// -----------------------------------------------------
// CONSTANTS
// -----------------------------------------------------

const VALID_PURCHASE_STATUSES = [
  "Not Ordered",
  "Ordered",
  "Received",
  "Sent to Lab",
  "Completed",
  "Cancelled",
];

const VALID_BILL_STATUSES = [
  "Draft",
  "Received",
  "Cancelled",
];

const VALID_PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Card",
  "Bank Transfer",
  "Other",
];

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

function convertDate(
  value: string | Date | null | undefined
): Date | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid date provided.");
  }

  return date;
}

function validateMoney(value: number, field: string) {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a valid non-negative amount.`);
  }
}

function validateQuantity(value: number) {
  if (!Number.isInteger(value) || value < 1) {
    throw new Error("Quantity must be a whole number greater than zero.");
  }
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function validatePurchaseStatus(status: string) {
  if (!VALID_PURCHASE_STATUSES.includes(status)) {
    throw new Error("Invalid lens purchase status.");
  }
}

function validateBillStatus(status: string) {
  if (!VALID_BILL_STATUSES.includes(status)) {
    throw new Error("Invalid supplier bill status.");
  }
}

function generatePurchaseNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const uniquePart = randomUUID().slice(0, 8).toUpperCase();

  return `LPU-${date}-${uniquePart}`;
}

function generateSupplierBillNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const uniquePart = randomUUID().slice(0, 8).toUpperCase();

  return `LSB-${date}-${uniquePart}`;
}

function includePurchaseDetails() {
  return {
    supplier: true,
    order: {
      include: {
        customer: true,
      },
    },
    orderItem: true,
    supplierBills: {
      include: {
        bill: true,
      },
    },
  };
}

function includeSupplierBillDetails() {
  return {
    supplier: true,
    purchases: {
      include: {
        purchase: {
          include: {
            order: {
              include: {
                customer: true,
              },
            },
            orderItem: true,
          },
        },
      },
    },
    payments: {
      orderBy: {
        paymentDate: "desc" as const,
      },
    },
  };
}

// -----------------------------------------------------
// HANDLERS
// -----------------------------------------------------

export function registerLensPurchaseHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // =====================================================
  // SUPPLIERS
  // =====================================================

  // GET ALL SUPPLIERS
  ipcMain.handle("lensSuppliers:getAll", async () => {
    return prisma.lensSupplier.findMany({
      orderBy: {
        name: "asc",
      },
    });
  });

  // GET ACTIVE SUPPLIERS
  ipcMain.handle("lensSuppliers:getActive", async () => {
    return prisma.lensSupplier.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  });

  // CREATE SUPPLIER
  ipcMain.handle(
    "lensSuppliers:create",
    async (_event, data: SupplierPayload) => {
      if (!data.id) {
        throw new Error("Supplier ID is required.");
      }

      const name = data.name?.trim();

      if (!name) {
        throw new Error("Supplier name is required.");
      }

      return prisma.lensSupplier.create({
        data: {
          id: data.id,
          name,
          contactPerson: data.contactPerson?.trim() || null,
          phone: data.phone?.trim() || null,
          email: data.email?.trim() || null,
          address: data.address?.trim() || null,
          gstin: data.gstin?.trim() || null,
          notes: data.notes?.trim() || null,
        },
      });
    }
  );

  // UPDATE SUPPLIER
  ipcMain.handle(
    "lensSuppliers:update",
    async (_event, data: UpdateSupplierPayload) => {
      if (!data.id) {
        throw new Error("Supplier ID is required.");
      }

      if (data.name !== undefined && !data.name.trim()) {
        throw new Error("Supplier name is required.");
      }

      return prisma.lensSupplier.update({
        where: {
          id: data.id,
        },
        data: {
          ...(data.name !== undefined && {
            name: data.name.trim(),
          }),
          ...(data.contactPerson !== undefined && {
            contactPerson: data.contactPerson?.trim() || null,
          }),
          ...(data.phone !== undefined && {
            phone: data.phone?.trim() || null,
          }),
          ...(data.email !== undefined && {
            email: data.email?.trim() || null,
          }),
          ...(data.address !== undefined && {
            address: data.address?.trim() || null,
          }),
          ...(data.gstin !== undefined && {
            gstin: data.gstin?.trim() || null,
          }),
          ...(data.notes !== undefined && {
            notes: data.notes?.trim() || null,
          }),
        },
      });
    }
  );

  // ACTIVATE / DEACTIVATE SUPPLIER
  ipcMain.handle(
    "lensSuppliers:updateStatus",
    async (_event, data: { id: string; isActive: boolean }) => {
      if (!data.id) {
        throw new Error("Supplier ID is required.");
      }

      return prisma.lensSupplier.update({
        where: {
          id: data.id,
        },
        data: {
          isActive: data.isActive,
        },
      });
    }
  );

  // =====================================================
  // LENS PURCHASES
  // =====================================================

  // GET ALL LENS PURCHASES
  ipcMain.handle("lensPurchases:getAll", async () => {
    return prisma.lensPurchase.findMany({
      include: includePurchaseDetails(),
      orderBy: {
        createdAt: "desc",
      },
    });
  });

  // GET PURCHASES BY ORDER
  ipcMain.handle(
    "lensPurchases:getByOrder",
    async (_event, orderId: string) => {
      if (!orderId) {
        throw new Error("Order ID is required.");
      }

      return prisma.lensPurchase.findMany({
        where: {
          orderId,
        },
        include: includePurchaseDetails(),
        orderBy: {
          createdAt: "desc",
        },
      });
    }
  );

  // GET SINGLE PURCHASE
  ipcMain.handle(
    "lensPurchases:getById",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Lens purchase ID is required.");
      }

      return prisma.lensPurchase.findUnique({
        where: {
          id,
        },
        include: includePurchaseDetails(),
      });
    }
  );

  // CREATE LENS PURCHASE
  ipcMain.handle(
    "lensPurchases:create",
    async (_event, data: LensPurchasePayload) => {
      if (!data.orderId || !data.orderItemId) {
        throw new Error("Order and order item are required.");
      }

      const quantity = data.quantity ?? 1;
      const unitCost = roundMoney(data.unitCost ?? 0);

      validateQuantity(quantity);
      validateMoney(unitCost, "Lens cost");

      const expectedArrivalDate = convertDate(
        data.expectedArrivalDate
      );

      return prisma.$transaction(async (tx) => {
        const order = await tx.spectacleOrder.findUnique({
          where: {
            id: data.orderId,
          },
          select: {
            id: true,
            status: true,
          },
        });

        if (!order) {
          throw new Error("Spectacle order not found.");
        }

        if (order.status === "Cancelled") {
          throw new Error("Cannot create a lens purchase for a cancelled order.");
        }

        const orderItem = await tx.orderItem.findFirst({
          where: {
            id: data.orderItemId,
            orderId: data.orderId,
          },
        });

        if (!orderItem) {
          throw new Error(
            "Selected order item does not belong to this order."
          );
        }

        if (data.supplierId) {
          const supplier = await tx.lensSupplier.findUnique({
            where: {
              id: data.supplierId,
            },
            select: {
              id: true,
              isActive: true,
            },
          });

          if (!supplier) {
            throw new Error("Lens supplier not found.");
          }

          if (!supplier.isActive) {
            throw new Error("This supplier is inactive.");
          }
        }

        const purchase = await tx.lensPurchase.create({
          data: {
            id: data.id || randomUUID(),
            purchaseNumber: generatePurchaseNumber(),

            orderId: data.orderId,
            orderItemId: data.orderItemId,
            supplierId: data.supplierId || null,

            // Use supplied details, otherwise take snapshots
            // from the selected spectacle order item.
            lensBrand: data.lensBrand?.trim() || orderItem.lensBrand,
            lensModel: data.lensModel?.trim() || null,
            lensType: data.lensType?.trim() || orderItem.lensType,
            lensIndex: data.lensIndex?.trim() || orderItem.lensIndex,
            lensCoating:
              data.lensCoating?.trim() || orderItem.lensCoating,

            sphRight: orderItem.sphRight,
            cylRight: orderItem.cylRight,
            axisRight: orderItem.axisRight,
            addRight: orderItem.addRight,

            sphLeft: orderItem.sphLeft,
            cylLeft: orderItem.cylLeft,
            axisLeft: orderItem.axisLeft,
            addLeft: orderItem.addLeft,

            pdDistance: orderItem.pdDistance,
            pdNear: orderItem.pdNear,

            quantity,
            unitCost,
            totalCost: roundMoney(quantity * unitCost),

            status: "Not Ordered",
            expectedArrivalDate,
            notes: data.notes?.trim() || null,
          },
        });

        return tx.lensPurchase.findUniqueOrThrow({
          where: {
            id: purchase.id,
          },
          include: includePurchaseDetails(),
        });
      });
    }
  );

  // UPDATE LENS PURCHASE DETAILS
  ipcMain.handle(
    "lensPurchases:update",
    async (_event, data: UpdateLensPurchasePayload) => {
      if (!data.id) {
        throw new Error("Lens purchase ID is required.");
      }

      const existing = await prisma.lensPurchase.findUnique({
        where: {
          id: data.id,
        },
      });

      if (!existing) {
        throw new Error("Lens purchase not found.");
      }

      if (existing.status === "Cancelled") {
        throw new Error("Cancelled purchases cannot be edited.");
      }

      if (data.quantity !== undefined) {
        validateQuantity(data.quantity);
      }

      if (data.unitCost !== undefined) {
        validateMoney(data.unitCost, "Lens cost");
      }

      const quantity = data.quantity ?? existing.quantity;
      const unitCost = roundMoney(data.unitCost ?? existing.unitCost);

      const expectedArrivalDate =
        data.expectedArrivalDate !== undefined
          ? convertDate(data.expectedArrivalDate)
          : existing.expectedArrivalDate;

      const receivedDate =
        data.receivedDate !== undefined
          ? convertDate(data.receivedDate)
          : existing.receivedDate;

      return prisma.$transaction(async (tx) => {
        if (data.supplierId) {
          const supplier = await tx.lensSupplier.findUnique({
            where: {
              id: data.supplierId,
            },
            select: {
              id: true,
              isActive: true,
            },
          });

          if (!supplier) {
            throw new Error("Lens supplier not found.");
          }

          if (!supplier.isActive) {
            throw new Error("This supplier is inactive.");
          }
        }

        // Do not silently change costs after they have
        // been included in a supplier invoice.
        if (
          (data.quantity !== undefined || data.unitCost !== undefined) &&
          (await tx.lensSupplierBillPurchase.count({
            where: {
              purchaseId: data.id,
            },
          })) > 0
        ) {
          throw new Error(
            "This purchase is already included in a supplier bill. Its quantity and cost cannot be changed."
          );
        }

        const purchase = await tx.lensPurchase.update({
          where: {
            id: data.id,
          },
          data: {
            ...(data.supplierId !== undefined && {
              supplierId: data.supplierId || null,
            }),
            ...(data.lensBrand !== undefined && {
              lensBrand: data.lensBrand?.trim() || null,
            }),
            ...(data.lensModel !== undefined && {
              lensModel: data.lensModel?.trim() || null,
            }),
            ...(data.lensType !== undefined && {
              lensType: data.lensType?.trim() || null,
            }),
            ...(data.lensIndex !== undefined && {
              lensIndex: data.lensIndex?.trim() || null,
            }),
            ...(data.lensCoating !== undefined && {
              lensCoating: data.lensCoating?.trim() || null,
            }),
            ...(data.quantity !== undefined && {
              quantity,
            }),
            ...(data.unitCost !== undefined && {
              unitCost,
            }),
            totalCost: roundMoney(quantity * unitCost),
            ...(data.expectedArrivalDate !== undefined && {
              expectedArrivalDate,
            }),
            ...(data.receivedDate !== undefined && {
              receivedDate,
            }),
            ...(data.notes !== undefined && {
              notes: data.notes?.trim() || null,
            }),
          },
        });

        return tx.lensPurchase.findUniqueOrThrow({
          where: {
            id: purchase.id,
          },
          include: includePurchaseDetails(),
        });
      });
    }
  );

  // UPDATE LENS PURCHASE STATUS
  ipcMain.handle(
    "lensPurchases:updateStatus",
    async (
      _event,
      data: {
        id: string;
        status: string;
      }
    ) => {
      if (!data.id) {
        throw new Error("Lens purchase ID is required.");
      }

      validatePurchaseStatus(data.status);

      return prisma.$transaction(async (tx) => {
        const existing = await tx.lensPurchase.findUnique({
          where: {
            id: data.id,
          },
        });

        if (!existing) {
          throw new Error("Lens purchase not found.");
        }

        if (existing.status === data.status) {
          return tx.lensPurchase.findUniqueOrThrow({
            where: {
              id: data.id,
            },
            include: includePurchaseDetails(),
          });
        }

        if (existing.status === "Cancelled") {
          throw new Error("Cancelled purchases cannot be changed.");
        }

        if (existing.status === "Completed") {
          throw new Error("Completed purchases cannot be changed.");
        }

        if (
          data.status === "Not Ordered" &&
          existing.status !== "Not Ordered"
        ) {
          throw new Error(
            "A purchase cannot be moved back to Not Ordered."
          );
        }

        if (data.status === "Received" && existing.status !== "Ordered") {
          throw new Error(
            "Only an ordered purchase can be marked as received."
          );
        }

        if (
          data.status === "Sent to Lab" &&
          existing.status !== "Received"
        ) {
          throw new Error(
            "Only a received lens purchase can be sent to the laboratory."
          );
        }

        if (
          data.status === "Completed" &&
          existing.status !== "Sent to Lab"
        ) {
          throw new Error(
            "Only a purchase sent to the laboratory can be completed."
          );
        }

        if (data.status === "Ordered" && existing.status !== "Not Ordered") {
          throw new Error(
            "Only a purchase that has not been ordered can be marked as ordered."
          );
        }

        if (
          data.status === "Cancelled" &&
          (await tx.lensSupplierBillPurchase.count({
            where: {
              purchaseId: data.id,
            },
          })) > 0
        ) {
          throw new Error(
            "This purchase is included in a supplier bill and cannot be cancelled."
          );
        }

        await tx.lensPurchase.update({
          where: {
            id: data.id,
          },
          data: {
            status: data.status,
            ...(data.status === "Ordered" &&
              !existing.orderDate && {
                orderDate: new Date(),
              }),
            ...(data.status === "Received" && {
              receivedDate: new Date(),
            }),
          },
        });

        return tx.lensPurchase.findUniqueOrThrow({
          where: {
            id: data.id,
          },
          include: includePurchaseDetails(),
        });
      });
    }
  );

  // =====================================================
  // SUPPLIER BILLS
  // =====================================================

  // GET ALL SUPPLIER BILLS
  ipcMain.handle("lensSupplierBills:getAll", async () => {
    const bills = await prisma.lensSupplierBill.findMany({
      include: includeSupplierBillDetails(),
      orderBy: {
        billDate: "desc",
      },
    });

    return bills.map((bill) => {
      const paidAmount = roundMoney(
        bill.payments.reduce((sum, payment) => sum + payment.amount, 0)
      );

      return {
        ...bill,
        paidAmount,
        balanceAmount: roundMoney(bill.totalAmount - paidAmount),
      };
    });
  });

  // GET SUPPLIER BILLS BY SUPPLIER
  ipcMain.handle(
    "lensSupplierBills:getBySupplier",
    async (_event, supplierId: string) => {
      if (!supplierId) {
        throw new Error("Supplier ID is required.");
      }

      const bills = await prisma.lensSupplierBill.findMany({
        where: {
          supplierId,
        },
        include: includeSupplierBillDetails(),
        orderBy: {
          billDate: "desc",
        },
      });

      return bills.map((bill) => {
        const paidAmount = roundMoney(
          bill.payments.reduce((sum, payment) => sum + payment.amount, 0)
        );

        return {
          ...bill,
          paidAmount,
          balanceAmount: roundMoney(bill.totalAmount - paidAmount),
        };
      });
    }
  );

  // GET SINGLE SUPPLIER BILL
  ipcMain.handle(
    "lensSupplierBills:getById",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Supplier bill ID is required.");
      }

      const bill = await prisma.lensSupplierBill.findUnique({
        where: {
          id,
        },
        include: includeSupplierBillDetails(),
      });

      if (!bill) return null;

      const paidAmount = roundMoney(
        bill.payments.reduce((sum, payment) => sum + payment.amount, 0)
      );

      return {
        ...bill,
        paidAmount,
        balanceAmount: roundMoney(bill.totalAmount - paidAmount),
      };
    }
  );

  // CREATE SUPPLIER BILL
  ipcMain.handle(
    "lensSupplierBills:create",
    async (_event, data: CreateSupplierBillPayload) => {
      if (!data.supplierId || !data.invoiceNumber?.trim()) {
        throw new Error("Supplier and invoice number are required.");
      }

      if (!Array.isArray(data.purchaseIds) || data.purchaseIds.length === 0) {
        throw new Error("Select at least one lens purchase for this bill.");
      }

      if (new Set(data.purchaseIds).size !== data.purchaseIds.length) {
        throw new Error("Duplicate lens purchases are not allowed.");
      }

      const billDate = convertDate(data.billDate);

      if (!billDate) {
        throw new Error("Supplier bill date is required.");
      }

      const dueDate = convertDate(data.dueDate);
      const taxAmount = roundMoney(data.taxAmount ?? 0);

      validateMoney(taxAmount, "Tax amount");

      return prisma.$transaction(async (tx) => {
        const supplier = await tx.lensSupplier.findUnique({
          where: {
            id: data.supplierId,
          },
        });

        if (!supplier) {
          throw new Error("Lens supplier not found.");
        }

        const purchases = await tx.lensPurchase.findMany({
          where: {
            id: {
              in: data.purchaseIds,
            },
          },
        });

        if (purchases.length !== data.purchaseIds.length) {
          throw new Error("One or more selected lens purchases were not found.");
        }

        for (const purchase of purchases) {
          if (purchase.supplierId !== data.supplierId) {
            throw new Error(
              "All purchases in a supplier bill must belong to the selected supplier."
            );
          }

          if (purchase.status === "Cancelled") {
            throw new Error(
              "Cancelled lens purchases cannot be added to a supplier bill."
            );
          }

          if (purchase.status === "Not Ordered" || purchase.status === "Ordered") {
            throw new Error(
              "Only received or later-stage purchases can be added to a supplier bill."
            );
          }

          const alreadyBilled = await tx.lensSupplierBillPurchase.findFirst({
            where: {
              purchaseId: purchase.id,
            },
          });

          if (alreadyBilled) {
            throw new Error(
              `Purchase ${purchase.purchaseNumber} is already included in another supplier bill.`
            );
          }
        }

        const subtotal = roundMoney(
          purchases.reduce((sum, purchase) => sum + purchase.totalCost, 0)
        );

        const totalAmount = roundMoney(subtotal + taxAmount);

        const bill = await tx.lensSupplierBill.create({
          data: {
            id: randomUUID(),
            billNumber: generateSupplierBillNumber(),
            invoiceNumber: data.invoiceNumber.trim(),
            supplierId: data.supplierId,
            billDate,
            dueDate: dueDate ?? null,
            subtotal,
            taxAmount,
            totalAmount,
            status: "Draft",
            notes: data.notes?.trim() || null,
            purchases: {
              create: purchases.map((purchase) => ({
                id: randomUUID(),
                purchaseId: purchase.id,
                quantity: purchase.quantity,
                unitCost: purchase.unitCost,
                totalCost: purchase.totalCost,
              })),
            },
          },
        });

        return tx.lensSupplierBill.findUniqueOrThrow({
          where: {
            id: bill.id,
          },
          include: includeSupplierBillDetails(),
        });
      });
    }
  );

  // UPDATE SUPPLIER BILL STATUS
  ipcMain.handle(
    "lensSupplierBills:updateStatus",
    async (
      _event,
      data: {
        id: string;
        status: string;
      }
    ) => {
      if (!data.id) {
        throw new Error("Supplier bill ID is required.");
      }

      validateBillStatus(data.status);

      return prisma.$transaction(async (tx) => {
        const existing = await tx.lensSupplierBill.findUnique({
          where: {
            id: data.id,
          },
        });

        if (!existing) {
          throw new Error("Supplier bill not found.");
        }

        if (existing.status === "Cancelled") {
          throw new Error("Cancelled supplier bills cannot be changed.");
        }

        if (data.status === "Cancelled") {
          const paymentCount = await tx.lensSupplierPayment.count({
            where: {
              billId: data.id,
            },
          });

          if (paymentCount > 0) {
            throw new Error(
              "A supplier bill with recorded payments cannot be cancelled."
            );
          }
        }

        return tx.lensSupplierBill.update({
          where: {
            id: data.id,
          },
          data: {
            status: data.status,
          },
          include: includeSupplierBillDetails(),
        });
      });
    }
  );

  // =====================================================
  // SUPPLIER PAYMENTS
  // =====================================================

  // GET PAYMENTS BY BILL
  ipcMain.handle(
    "lensSupplierPayments:getByBill",
    async (_event, billId: string) => {
      if (!billId) {
        throw new Error("Supplier bill ID is required.");
      }

      return prisma.lensSupplierPayment.findMany({
        where: {
          billId,
        },
        orderBy: {
          paymentDate: "desc",
        },
      });
    }
  );

  // ADD SUPPLIER PAYMENT
  ipcMain.handle(
    "lensSupplierPayments:create",
    async (_event, data: SupplierPaymentPayload) => {
      if (!data.billId) {
        throw new Error("Supplier bill ID is required.");
      }

      validateMoney(data.amount, "Payment amount");

      if (data.amount <= 0) {
        throw new Error("Payment amount must be greater than zero.");
      }

      if (!VALID_PAYMENT_METHODS.includes(data.paymentMethod)) {
        throw new Error("Invalid payment method.");
      }

      const paymentDate = convertDate(data.paymentDate);

      return prisma.$transaction(async (tx) => {
        const bill = await tx.lensSupplierBill.findUnique({
          where: {
            id: data.billId,
          },
          include: {
            payments: true,
          },
        });

        if (!bill) {
          throw new Error("Supplier bill not found.");
        }

        if (bill.status !== "Received") {
          throw new Error(
            "Payments can only be recorded against received supplier bills."
          );
        }

        const alreadyPaid = bill.payments.reduce(
          (sum, payment) => sum + payment.amount,
          0
        );

        const balance = roundMoney(bill.totalAmount - alreadyPaid);
        const amount = roundMoney(data.amount);

        if (amount > balance) {
          throw new Error(
            `Payment exceeds the outstanding balance of ₹${balance.toFixed(2)}.`
          );
        }

        const payment = await tx.lensSupplierPayment.create({
          data: {
            id: randomUUID(),
            billId: data.billId,
            amount,
            paymentMethod: data.paymentMethod,
            paymentDate: paymentDate ?? new Date(),
            transactionReference:
              data.transactionReference?.trim() || null,
            notes: data.notes?.trim() || null,
          },
        });

        return payment;
      });
    }
  );

  // DELETE SUPPLIER PAYMENT
  ipcMain.handle(
    "lensSupplierPayments:delete",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Supplier payment ID is required.");
      }

      return prisma.lensSupplierPayment.delete({
        where: {
          id,
        },
      });
    }
  );
}
