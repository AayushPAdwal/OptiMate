
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

export function registerHistoryHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  ipcMain.handle(
    "history:getByCustomer",
    async (_event, customerId: string) => {
      if (!customerId) {
        throw new Error("Customer ID is required.");
      }

      const customer = await prisma.customer.findUnique({
        where: { id: customerId },
        select: {
          id: true,
          createdAt: true,
        },
      });

      if (!customer) {
        throw new Error("Customer not found.");
      }

      const [
        examinations,
        prescriptions,
        orders,
        bills,
        payments,
      ] = await Promise.all([
        prisma.eyeExamination.findMany({
          where: { customerId },
          orderBy: { examinationDate: "desc" },
        }),

        prisma.prescription.findMany({
          where: { customerId },
          orderBy: { prescriptionDate: "desc" },
        }),

        prisma.spectacleOrder.findMany({
          where: { customerId },
          orderBy: { orderDate: "desc" },
        }),

        prisma.bill.findMany({
          where: { customerId },
          orderBy: { billDate: "desc" },
        }),

        // Query payments once to prevent duplicate timeline entries.
        // A payment may be linked to both an order and a bill.
        prisma.payment.findMany({
          where: {
            OR: [
              {
                bill: {
                  is: { customerId },
                },
              },
              {
                order: {
                  is: { customerId },
                },
              },
            ],
          },
          include: {
            bill: {
              select: {
                billNumber: true,
              },
            },
            order: {
              select: {
                orderNumber: true,
              },
            },
          },
          orderBy: { paymentDate: "desc" },
        }),
      ]);

      const history = [
        {
          id: `customer-${customer.id}`,
          type: "CUSTOMER",
          title: "Customer Registered",
          description: "Customer profile was created.",
          date: customer.createdAt,
        },

        ...examinations.map((exam) => ({
          id: `examination-${exam.id}`,
          type: "EXAMINATION",
          title: "Eye Examination",
          description:
            exam.chiefComplaints ||
            (exam.examinedBy
              ? `Examined by ${exam.examinedBy}`
              : "Eye examination recorded."),
          date: exam.examinationDate,
          referenceId: exam.id,
        })),

        ...prescriptions.map((prescription) => ({
          id: `prescription-${prescription.id}`,
          type: "PRESCRIPTION",
          title: "Prescription Added",
          description:
            prescription.source === "EXTERNAL"
              ? `External prescription${prescription.doctorName ? ` by ${prescription.doctorName}` : ""}`
              : "In-house prescription recorded.",
          date: prescription.prescriptionDate,
          referenceId: prescription.id,
        })),

        ...orders.map((order) => ({
          id: `order-${order.id}`,
          type: "ORDER",
          title: `Spectacle Order ${order.orderNumber}`,
          description: `Order status: ${order.status}`,
          date: order.orderDate,
          amount: order.totalAmount,
          status: order.status,
          referenceId: order.id,
        })),

        ...bills.map((bill) => ({
          id: `bill-${bill.id}`,
          type: "BILL",
          title: `Bill ${bill.billNumber}`,
          description: `Bill status: ${bill.status}`,
          date: bill.billDate,
          amount: bill.totalAmount,
          status: bill.status,
          referenceId: bill.id,
        })),

        ...payments.map((payment) => ({
          id: `payment-${payment.id}`,
          type: "PAYMENT",
          title: "Payment Received",
          description: [
            payment.paymentMethod,
            payment.bill?.billNumber
              ? `Bill ${payment.bill.billNumber}`
              : null,
            payment.order?.orderNumber
              ? `Order ${payment.order.orderNumber}`
              : null,
          ]
            .filter(Boolean)
            .join(" • "),
          date: payment.paymentDate,
          amount: payment.amount,
          referenceId: payment.id,
        })),
      ];

      return history.sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );
    }
  );
}
