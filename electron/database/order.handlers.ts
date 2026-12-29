import type { IpcMain } from "electron";
import type {
  Prisma,
  PrismaClient,
} from "../../generated/prisma/client";
import { randomUUID } from "node:crypto";

type PaymentMethod =
  | "Cash"
  | "UPI"
  | "Card"
  | "Bank Transfer"
  | "Other"
  | "Not specified";

type OrderItemPayload = {
  id: string;
  prescriptionId?: string | null;
  frameType?: string | null;
  frameBrand?: string | null;
  frameModel?: string | null;
  frameColor?: string | null;
  frameSize?: string | null;
  frameVariantId?: string | null;

  lensBrand?: string | null;
  lensType?: string | null;
  lensIndex?: string | null;
  lensCoating?: string | null;

  quantity: number;
  frameUnitPrice: number;
  lensUnitPrice: number;
  discount?: number;

  sphRight?: number | null;
  cylRight?: number | null;
  axisRight?: number | null;
  addRight?: number | null;
  visionRight?: string | null;

  sphLeft?: number | null;
  cylLeft?: number | null;
  axisLeft?: number | null;
  addLeft?: number | null;
  visionLeft?: string | null;

  pdDistance?: number | null;
  pdNear?: number | null;
  notes?: string | null;
};

type CreateOrderPayload = {
  id: string;
  customerId: string;
  orderDate?: string | Date | null;
  expectedDeliveryDate?: string | Date | null;
  status?: string;
  discount?: number;
  taxAmount?: number;
  advanceAmount?: number;
  advancePaymentMethod?: PaymentMethod;
  advancePaymentDate?: string | Date | null;
  advanceTransactionReference?: string | null;
  notes?: string | null;
  items: OrderItemPayload[];
};

type UpdateOrderPayload = {
  id: string;
  orderDate?: string | Date | null;
  expectedDeliveryDate?: string | Date | null;
  status?: string;
  discount?: number;
  taxAmount?: number;
  notes?: string | null;
  items?: OrderItemPayload[];
};

type AddOrderPaymentPayload = {
  id?: string;
  orderId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate?: string | Date | null;
  transactionReference?: string | null;
  notes?: string | null;
};

const VALID_STATUSES = [
  "Pending",
  "In Progress",
  "Ready",
  "Delivered",
  "Cancelled",
];

const VALID_PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Card",
  "Bank Transfer",
  "Other",
  "Not specified",
];

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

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

function validateStatus(status: string) {
  if (!VALID_STATUSES.includes(status)) {
    throw new Error("Invalid order status.");
  }
}

function validatePaymentMethod(method: string) {
  if (!VALID_PAYMENT_METHODS.includes(method)) {
    throw new Error("Select a valid payment method.");
  }
}

function validateMoney(value: number, field: string) {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a valid non-negative amount.`);
  }
}

function prepareItems(items: OrderItemPayload[]) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("An order must contain at least one item.");
  }

  return items.map((item) => {
    if (!item.id) {
      throw new Error("Every order item must have an ID.");
    }

    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error("Item quantity must be at least 1.");
    }

    validateMoney(item.frameUnitPrice, "Frame unit price");
    validateMoney(item.lensUnitPrice, "Lens unit price");

    const discount = roundMoney(item.discount ?? 0);
    validateMoney(discount, "Item discount");

    const frameTotal = roundMoney(
      item.quantity * item.frameUnitPrice
    );

    const lensTotal = roundMoney(
      item.quantity * item.lensUnitPrice
    );

    const grossTotal = roundMoney(frameTotal + lensTotal);

    if (discount > grossTotal) {
      throw new Error("Item discount cannot exceed its gross price.");
    }

    return {
      ...item,
      prescriptionId: item.prescriptionId || null,
      frameUnitPrice: roundMoney(item.frameUnitPrice),
      lensUnitPrice: roundMoney(item.lensUnitPrice),
      frameTotal,
      lensTotal,
      discount,
      totalPrice: roundMoney(grossTotal - discount),
    };
  });
}

function calculateTotals(
  items: ReturnType<typeof prepareItems>,
  discount: number,
  taxAmount: number
) {
  validateMoney(discount, "Order discount");
  validateMoney(taxAmount, "Tax amount");

  const subtotal = roundMoney(
    items.reduce((sum, item) => sum + item.totalPrice, 0)
  );

  discount = roundMoney(discount);
  taxAmount = roundMoney(taxAmount);

  if (discount > subtotal) {
    throw new Error("Order discount cannot exceed subtotal.");
  }

  return {
    subtotal,
    discount,
    taxAmount,
    totalAmount: roundMoney(subtotal - discount + taxAmount),
  };
}



function includeOrderDetails() {
  return {
    items: {
      include: {
        prescription: true,
      },
    },
    payments: {
      orderBy: {
        paymentDate: "asc" as const,
      },
    },
  };
}


type InventoryOrderItem = {
  frameVariantId?: string | null;
  quantity: number;
};

// Combine multiple order items using the same frame variant.
function aggregateFrameItems(items: InventoryOrderItem[]) {
  const quantities = new Map<string, number>();

  for (const item of items) {
    if (!item.frameVariantId) continue;

    quantities.set(
      item.frameVariantId,
      (quantities.get(item.frameVariantId) ?? 0) + item.quantity
    );
  }

  return quantities;
}

// Find the reservations that are still outstanding for an order.
// Older orders without reservation movements are safely ignored.
async function getOutstandingOrderReservations(
  tx: Prisma.TransactionClient,
  orderId: string
) {
  const movements = await tx.frameStockMovement.findMany({
    where: {
      referenceId: orderId,
      movementType: {
        in: [
          "ORDER_RESERVED",
          "ORDER_RESERVATION_RELEASED",
        ],
      },
    },
    select: {
      frameVariantId: true,
      movementType: true,
      quantity: true,
    },
  });

  const reservations = new Map<string, number>();

  for (const movement of movements) {
    const current =
      reservations.get(movement.frameVariantId) ?? 0;

    const difference =
      movement.movementType === "ORDER_RESERVED"
        ? movement.quantity
        : -movement.quantity;

    reservations.set(
      movement.frameVariantId,
      current + difference
    );
  }

  for (const [variantId, quantity] of reservations) {
    if (quantity < 0) {
      throw new Error(
        `Invalid reservation history for frame variant ${variantId}.`
      );
    }

    if (quantity === 0) {
      reservations.delete(variantId);
    }
  }

  return reservations;
}

// Reserve inventory for an order.
async function reserveFrameStock(
  tx: Prisma.TransactionClient,
  orderId: string,
  items: InventoryOrderItem[]
) {
  const quantities = aggregateFrameItems(items);

  for (const [variantId, quantity] of quantities) {
    const variant = await tx.frameVariant.findUnique({
      where: { id: variantId },
      include: { frame: true },
    });

    if (!variant) {
      throw new Error("A selected frame variant no longer exists.");
    }

    if (!variant.isActive || !variant.frame.isActive) {
      throw new Error(
        `${variant.frame.brand} ${variant.model} is inactive and cannot be ordered.`
      );
    }

    const available =
      variant.physicalQuantity - variant.reservedQuantity;

    if (available < quantity) {
      throw new Error(
        `Insufficient stock for ${variant.frame.brand} ${variant.model} ${variant.color} ${variant.size}. Available: ${available}, requested: ${quantity}.`
      );
    }

    await tx.frameVariant.update({
      where: { id: variantId },
      data: {
        reservedQuantity: {
          increment: quantity,
        },
      },
    });

    await tx.frameStockMovement.create({
      data: {
        id: randomUUID(),
        frameVariantId: variantId,
        movementType: "ORDER_RESERVED",
        quantity,
        note: `Reserved for order ${orderId}`,
        referenceId: orderId,
      },
    });
  }
}

// Release all outstanding reservations for an order.
// When deliver=true, physical stock is also deducted.
async function releaseFrameReservations(
  tx: Prisma.TransactionClient,
  orderId: string,
  deliver = false
) {
  const reservations =
    await getOutstandingOrderReservations(tx, orderId);

  for (const [variantId, quantity] of reservations) {
    const variant = await tx.frameVariant.findUnique({
      where: { id: variantId },
      include: { frame: true },
    });

    if (!variant) {
      throw new Error(
        `Reserved frame variant ${variantId} could not be found.`
      );
    }

    if (variant.reservedQuantity < quantity) {
      throw new Error(
        `Reserved stock is inconsistent for ${variant.frame.brand} ${variant.model}.`
      );
    }

    if (deliver && variant.physicalQuantity < quantity) {
      throw new Error(
        `Insufficient physical stock to deliver ${variant.frame.brand} ${variant.model}.`
      );
    }

    await tx.frameVariant.update({
      where: { id: variantId },
      data: {
        reservedQuantity: {
          decrement: quantity,
        },
        ...(deliver && {
          physicalQuantity: {
            decrement: quantity,
          },
        }),
      },
    });

    await tx.frameStockMovement.create({
      data: {
        id: randomUUID(),
        frameVariantId: variantId,
        movementType: "ORDER_RESERVATION_RELEASED",
        quantity,
        note: deliver
          ? `Reservation released on delivery of order ${orderId}`
          : `Reservation released for order ${orderId}`,
        referenceId: orderId,
      },
    });

    if (deliver) {
      await tx.frameStockMovement.create({
        data: {
          id: randomUUID(),
          frameVariantId: variantId,
          movementType: "ORDER_DELIVERED",
          quantity: -quantity,
          note: `Frame stock deducted on delivery of order ${orderId}`,
          referenceId: orderId,
        },
      });
    }
  }
}

// Direct physical stock deduction for an order created
// with Delivered status (no reservation was created).
async function deductFrameStockDirectly(
  tx: Prisma.TransactionClient,
  orderId: string,
  items: InventoryOrderItem[]
) {
  const quantities = aggregateFrameItems(items);

  for (const [variantId, quantity] of quantities) {
    const variant = await tx.frameVariant.findUnique({
      where: { id: variantId },
      include: { frame: true },
    });

    if (!variant) {
      throw new Error("A selected frame variant no longer exists.");
    }

    if (!variant.isActive || !variant.frame.isActive) {
      throw new Error(
        `${variant.frame.brand} ${variant.model} is inactive and cannot be ordered.`
      );
    }

    const available =
      variant.physicalQuantity - variant.reservedQuantity;

    if (available < quantity) {
      throw new Error(
        `Insufficient stock for ${variant.frame.brand} ${variant.model}. Available: ${available}, requested: ${quantity}.`
      );
    }

    await tx.frameVariant.update({
      where: { id: variantId },
      data: {
        physicalQuantity: {
          decrement: quantity,
        },
      },
    });

    await tx.frameStockMovement.create({
      data: {
        id: randomUUID(),
        frameVariantId: variantId,
        movementType: "ORDER_DELIVERED",
        quantity: -quantity,
        note: `Stock deducted for order ${orderId}`,
        referenceId: orderId,
      },
    });
  }
}

export function registerOrderHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // Get all orders for a customer, including payment history.
  ipcMain.handle(
    "orders:getByCustomer",
    async (_event, customerId: string) => {
      return prisma.spectacleOrder.findMany({
        where: { customerId },
        include: includeOrderDetails(),
        orderBy: [
          { orderDate: "desc" },
          { createdAt: "desc" },
        ],
      });
    }
  );

    // Get all orders with customer details, items and payment history.
  ipcMain.handle(
    "orders:getAll",
    async () => {
      return prisma.spectacleOrder.findMany({
        include: {
          customer: true,
          ...includeOrderDetails(),
        },
        orderBy: [
          { orderDate: "desc" },
          { createdAt: "desc" },
        ],
      });
    }
  );
  
  // Get a single order with its customer, items and payments.
  ipcMain.handle(
    "orders:getById",
    async (_event, id: string) => {
      return prisma.spectacleOrder.findUnique({
        where: { id },
        include: {
          customer: true,
          ...includeOrderDetails(),
        },
      });
    }
  );

  // Create an order and optionally record its advance payment.
  ipcMain.handle(
    "orders:create",
    async (_event, data: CreateOrderPayload) => {
      if (!data.id || !data.customerId) {
        throw new Error("Order and customer IDs are required.");
      }

      const items = prepareItems(data.items);

      const totals = calculateTotals(
        items,
        data.discount ?? 0,
        data.taxAmount ?? 0
      );

      const advanceAmount = roundMoney(data.advanceAmount ?? 0);
      validateMoney(advanceAmount, "Advance amount");

      if (advanceAmount > totals.totalAmount) {
        throw new Error("Advance amount cannot exceed order total.");
      }

      if (advanceAmount > 0) {
        validatePaymentMethod(
          data.advancePaymentMethod ?? "Not specified"
        );
      }

      const status = data.status ?? "Pending";
      validateStatus(status);

      const orderDate = convertDate(data.orderDate) ?? new Date();

      const expectedDeliveryDate = convertDate(
        data.expectedDeliveryDate
      );

      const advancePaymentDate =
        convertDate(data.advancePaymentDate) ?? new Date();

      return prisma.$transaction(async (tx) => {
        const customer = await tx.customer.findUnique({
          where: { id: data.customerId },
          select: { id: true },
        });

        if (!customer) {
          throw new Error("Customer not found.");
        }

        const prescriptionIds = [
          ...new Set(
            items
              .map((item) => item.prescriptionId)
              .filter((id): id is string => Boolean(id))
          ),
        ];

        if (prescriptionIds.length > 0) {
          const prescriptions = await tx.prescription.findMany({
            where: {
              id: { in: prescriptionIds },
              customerId: data.customerId,
            },
            select: { id: true },
          });

          if (prescriptions.length !== prescriptionIds.length) {
            throw new Error(
              "One or more prescriptions do not belong to this customer."
            );
          }
        }
// Reserve or deduct frame inventory according to the initial order status.
if (
  status === "Pending" ||
  status === "In Progress" ||
  status === "Ready"
) {
  await reserveFrameStock(tx, data.id, items);
} else if (status === "Delivered") {
  await deductFrameStockDirectly(tx, data.id, items);
}


// Generate order number based on the entered order date.
const orderNumberSettings =
  await tx.orderNumberSettings.findUnique({
    where: { id: "default" },
  });

const prefix = orderNumberSettings?.prefix ?? "ORD";
const numberDigits = orderNumberSettings?.numberDigits ?? 4;
const startingNumber =
  orderNumberSettings?.startingNumber ?? 1;

// Indian financial year: 1 April to 31 March.
const orderYear = orderDate.getFullYear();
const orderMonth = orderDate.getMonth();

const financialYearStart =
  orderMonth >= 3 ? orderYear : orderYear - 1;

const financialYearEnd = financialYearStart + 1;

const financialYear =
  `${String(financialYearStart).slice(-2)}-${String(
    financialYearEnd
  ).slice(-2)}`;

// Allocate the next number for this financial year.
// Each financial year maintains its own sequence.
const sequence = await tx.orderNumberSequence.upsert({
  where: {
    financialYear,
  },
  create: {
    financialYear,
    nextNumber: startingNumber + 1,
  },
  update: {
    nextNumber: {
      increment: 1,
    },
  },
});

// The stored nextNumber is one ahead of the allocated number.
const allocatedNumber = sequence.nextNumber - 1;

const generatedOrderNumber =
  `${prefix}/${financialYear}/${String(allocatedNumber).padStart(
    numberDigits,
    "0"
  )}`;


        const order = await tx.spectacleOrder.create({
          data: {
            id: data.id,
            orderNumber: generatedOrderNumber,
            customerId: data.customerId,
            orderDate,
            expectedDeliveryDate,
            status,
            ...totals,
            advanceAmount,
            notes: data.notes || null,
            items: {
              create: items,
            },
          },
        });

        if (advanceAmount > 0) {
          await tx.payment.create({
            data: {
              id: randomUUID(),
              orderId: order.id,
              amount: advanceAmount,
              paymentMethod:
                data.advancePaymentMethod ?? "Not specified",
              paymentDate: advancePaymentDate,
              transactionReference:
                data.advanceTransactionReference || null,
              notes: "Advance payment recorded during order creation.",
            },
          });
        }

        return tx.spectacleOrder.findUniqueOrThrow({
          where: { id: order.id },
          include: includeOrderDetails(),
        });
      });
    }
  );

  // Update order details.
  // Payment history and billed financial details are protected.
  // Update order details and synchronize frame reservations.
// Payment history and billed financial details remain protected.
ipcMain.handle(
  "orders:update",
  async (_event, data: UpdateOrderPayload) => {
    return prisma.$transaction(async (tx) => {
      const existingOrder = await tx.spectacleOrder.findUnique({
        where: { id: data.id },
        include: {
          billLink: true,
          payments: true,
          items: true,
        },
      });

      if (!existingOrder) {
        throw new Error("Order not found.");
      }

      if (data.status !== undefined) {
        validateStatus(data.status);
      }

      const currentStatus = existingOrder.status;
      const nextStatus = data.status ?? currentStatus;

      // Delivered orders cannot be reopened or have their items changed.
      if (currentStatus === "Delivered") {
        if (
          nextStatus !== "Delivered" ||
          data.items !== undefined
        ) {
          throw new Error(
            "A delivered order cannot be reopened or have its items changed."
          );
        }
      }

      // Do not combine item replacement and delivery in one operation.
      if (
        data.items !== undefined &&
        nextStatus === "Delivered"
      ) {
        throw new Error(
          "Save the order items first, then mark the order as Delivered."
        );
      }

      console.log("Order financial history:", {
        orderId: data.id,
        billLink: existingOrder.billLink,
        paymentsCount: existingOrder.payments.length,
        hasItemsInPayload: data.items !== undefined,
        hasDiscountInPayload: data.discount !== undefined,
        hasTaxInPayload: data.taxAmount !== undefined,
      });

      const hasFinancialChanges =
        data.items !== undefined ||
        data.discount !== undefined ||
        data.taxAmount !== undefined;

      if (
        hasFinancialChanges &&
        (existingOrder.billLink !== null ||
          existingOrder.payments.length > 0)
      ) {
        throw new Error(
          "This order has payment or billing history. Its items, prices and discounts cannot be changed."
        );
      }

      const items =
        data.items !== undefined
          ? prepareItems(data.items)
          : undefined;

      const discount = data.discount ?? existingOrder.discount;
      const taxAmount = data.taxAmount ?? existingOrder.taxAmount;

      const totals =
        items !== undefined
          ? calculateTotals(items, discount, taxAmount)
          : (() => {
              validateMoney(discount, "Order discount");
              validateMoney(taxAmount, "Tax amount");

              const subtotal = existingOrder.subtotal;

              if (discount > subtotal) {
                throw new Error(
                  "Order discount cannot exceed subtotal."
                );
              }

              return {
                subtotal,
                discount,
                taxAmount,
                totalAmount: roundMoney(
                  subtotal - discount + taxAmount
                ),
              };
            })();

      // Validate prescription ownership for replacement items.
      if (items !== undefined) {
        const prescriptionIds = [
          ...new Set(
            items
              .map((item) => item.prescriptionId)
              .filter((id): id is string => Boolean(id))
          ),
        ];

        if (prescriptionIds.length > 0) {
          const prescriptions = await tx.prescription.findMany({
            where: {
              id: { in: prescriptionIds },
              customerId: existingOrder.customerId,
            },
            select: { id: true },
          });

          if (prescriptions.length !== prescriptionIds.length) {
            throw new Error(
              "One or more prescriptions do not belong to this customer."
            );
          }
        }
      }

      const currentIsActive =
        currentStatus === "Pending" ||
        currentStatus === "In Progress" ||
        currentStatus === "Ready";

      const nextIsActive =
        nextStatus === "Pending" ||
        nextStatus === "In Progress" ||
        nextStatus === "Ready";

      // CASE 1: Order items are being replaced.
      if (items !== undefined) {
        // Release reservations belonging to the old items.
        if (currentIsActive) {
          await releaseFrameReservations(tx, data.id);
        }

        // Reserve stock for the replacement items if the order remains active.
        if (nextIsActive) {
          await reserveFrameStock(tx, data.id, items);
        }
      } else {
        // CASE 2: Only the order status is changing.

        // Active -> Cancelled: release reserved stock.
        if (
          currentIsActive &&
          nextStatus === "Cancelled"
        ) {
          await releaseFrameReservations(tx, data.id);
        }

        // Active or Cancelled -> Delivered.
        if (
          nextStatus === "Delivered" &&
          currentStatus !== "Delivered"
        ) {
          const outstanding =
            await getOutstandingOrderReservations(tx, data.id);

          if (outstanding.size > 0) {
            // Verify that reservation history matches the order's items.
            const expected = aggregateFrameItems(
              existingOrder.items
            );

            for (const [variantId, quantity] of expected) {
              if (outstanding.get(variantId) !== quantity) {
                throw new Error(
                  "Frame reservation history does not match this order. Please check the stock before delivering."
                );
              }
            }

            if (outstanding.size !== expected.size) {
              throw new Error(
                "Frame reservation history does not match this order. Please check the stock before delivering."
              );
            }

            // Release reservations and deduct physical stock.
            await releaseFrameReservations(
              tx,
              data.id,
              true
            );
          } else {
            // Older orders may not have reservation history.
            // Deduct their physical stock directly.
            await deductFrameStockDirectly(
              tx,
              data.id,
              existingOrder.items
            );
          }
        }

        // Cancelled -> Pending / In Progress / Ready:
        // reserve stock again.
        if (
          currentStatus === "Cancelled" &&
          nextIsActive
        ) {
          await reserveFrameStock(
            tx,
            data.id,
            existingOrder.items
          );
        }
      }

      // Save the order only after stock operations succeed.
      return tx.spectacleOrder.update({
        where: { id: data.id },
        data: {
          ...(data.orderDate !== undefined && {
            orderDate: convertDate(data.orderDate) ?? new Date(),
          }),

          ...(data.expectedDeliveryDate !== undefined && {
            expectedDeliveryDate: convertDate(
              data.expectedDeliveryDate
            ),
          }),

          ...(data.status !== undefined && {
            status: data.status,
          }),

          ...totals,

          ...(data.notes !== undefined && {
            notes: data.notes || null,
          }),

          ...(items !== undefined && {
            items: {
              deleteMany: {},
              create: items,
            },
          }),
        },
        include: includeOrderDetails(),
      });
    });
  }
);
  // Record another payment against an order.
  // If the order has already been billed, link the payment to that bill too.
  ipcMain.handle(
    "orders:addPayment",
    async (_event, data: AddOrderPaymentPayload) => {
      validateMoney(data.amount, "Payment amount");

      const amount = roundMoney(data.amount);

      if (amount <= 0) {
        throw new Error("Payment amount must be greater than zero.");
      }

      validatePaymentMethod(data.paymentMethod);

      return prisma.$transaction(async (tx) => {
        const order = await tx.spectacleOrder.findUnique({
          where: { id: data.orderId },
          include: {
            payments: true,
            billLink: true,
          },
        });

        if (!order) {
          throw new Error("Order not found.");
        }

        if (order.status === "Cancelled") {
          throw new Error(
            "Payments cannot be added to a cancelled order."
          );
        }

        const paidAmount = roundMoney(
          order.payments.reduce(
            (sum, payment) => sum + payment.amount,
            0
          )
        );

        const balance = roundMoney(order.totalAmount - paidAmount);

        if (amount > balance) {
          throw new Error(
            `Payment exceeds the outstanding order balance of ₹${balance.toFixed(2)}.`
          );
        }

        if (balance <= 0) {
          throw new Error("This order is already fully paid.");
        }

        await tx.payment.create({
          data: {
            id: data.id || randomUUID(),
            orderId: order.id,
            billId: order.billLink?.billId ?? null,
            amount,
            paymentMethod: data.paymentMethod,
            paymentDate: convertDate(data.paymentDate) ?? new Date(),
            transactionReference: data.transactionReference || null,
            notes: data.notes || null,
          },
        });

        return tx.spectacleOrder.findUniqueOrThrow({
          where: { id: order.id },
          include: includeOrderDetails(),
        });
      });
    }
  );

  // Update order status only.
  // Delivery is allowed even if a balance remains unpaid.
 // Update order status and synchronize frame inventory.
ipcMain.handle(
  "orders:updateStatus",
  async (_event, data: { id: string; status: string }) => {
    validateStatus(data.status);

    return prisma.$transaction(async (tx) => {
      const order = await tx.spectacleOrder.findUnique({
        where: { id: data.id },
        include: {
          items: true,
        },
      });

      if (!order) {
        throw new Error("Order not found.");
      }

      const currentStatus = order.status;
      const nextStatus = data.status;

      // No inventory changes when the status is unchanged.
      if (currentStatus === nextStatus) {
        return order;
      }

      // Delivered orders cannot be reopened.
      if (currentStatus === "Delivered") {
        throw new Error(
          "A delivered order cannot be reopened or have its stock restored automatically."
        );
      }

      const currentIsActive =
        currentStatus === "Pending" ||
        currentStatus === "In Progress" ||
        currentStatus === "Ready";

      const nextIsActive =
        nextStatus === "Pending" ||
        nextStatus === "In Progress" ||
        nextStatus === "Ready";

      // Active -> Cancelled: release reserved frames.
      if (
        currentIsActive &&
        nextStatus === "Cancelled"
      ) {
        await releaseFrameReservations(tx, order.id);
      }

      // Cancelled -> Active: reserve frames again.
      if (
        currentStatus === "Cancelled" &&
        nextIsActive
      ) {
        await reserveFrameStock(
          tx,
          order.id,
          order.items
        );
      }

      // Active or Cancelled -> Delivered.
      if (nextStatus === "Delivered") {
        const outstanding =
          await getOutstandingOrderReservations(
            tx,
            order.id
          );

        if (outstanding.size > 0) {
          const expected = aggregateFrameItems(
            order.items
          );

          // Ensure every order item has its expected reservation.
          for (const [variantId, quantity] of expected) {
            if (outstanding.get(variantId) !== quantity) {
              throw new Error(
                "Frame reservation history does not match this order. Please check the stock before delivering."
              );
            }
          }

          if (outstanding.size !== expected.size) {
            throw new Error(
              "Frame reservation history does not match this order. Please check the stock before delivering."
            );
          }

          // Release reservations and deduct physical stock.
          await releaseFrameReservations(
            tx,
            order.id,
            true
          );
        } else {
          // Legacy order without reservation history.
          await deductFrameStockDirectly(
            tx,
            order.id,
            order.items
          );
        }
      }

      return tx.spectacleOrder.update({
        where: { id: order.id },
        data: {
          status: nextStatus,
        },
      });
    });
  }
);

  // Delete only orders with no financial history or bill association.
  
ipcMain.handle(
  "orders:delete",
  async (_event, id: string) => {
    if (!id) {
      throw new Error("Order ID is required.");
    }

    return prisma.$transaction(async (tx) => {
      const order = await tx.spectacleOrder.findUnique({
        where: { id },
        include: {
          billLink: true,
          payments: true,
        },
      });

      if (!order) {
  throw new Error("Order not found.");
}

if (order.status !== "Cancelled") {
  throw new Error(
    "Only cancelled orders can be deleted."
  );
}

if (order.billLink || order.payments.length > 0) {
  throw new Error(
    "This order has billing or payment history and cannot be deleted."
  );
}
// A cancelled order should not have any outstanding frame reservations.
const outstandingReservations =
  await getOutstandingOrderReservations(tx, id);

if (outstandingReservations.size > 0) {
  throw new Error(
    "This order still has reserved frame stock. Please resolve its inventory reservations before deleting it."
  );
}

      return tx.spectacleOrder.delete({
        where: { id },
      });
    });
  }
);
}