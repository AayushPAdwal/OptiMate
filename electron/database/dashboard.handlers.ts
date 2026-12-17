
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

function getStartOfDay(date: Date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function registerDashboardHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  ipcMain.handle("dashboard:getData", async () => {
    const today = new Date();
    const todayStart = getStartOfDay(today);

    const tomorrowStart = new Date(todayStart);
    tomorrowStart.setDate(tomorrowStart.getDate() + 1);

    // Last 7 calendar days, including today.
    const sevenDaysStart = new Date(todayStart);
    sevenDaysStart.setDate(sevenDaysStart.getDate() - 6);

    const [
      totalCustomers,
      todayExaminations,
      pendingOrders,
      payments,
      recentOrders,
      frameVariants,
      totalOrders,
      bills,
    ] = await Promise.all([
      // Total registered customers
      prisma.customer.count(),

      // Today's eye examinations
      prisma.eyeExamination.count({
        where: {
          examinationDate: {
            gte: todayStart,
            lt: tomorrowStart,
          },
        },
      }),

      // Orders not yet delivered or cancelled
      prisma.spectacleOrder.count({
        where: {
          status: {
            notIn: ["Delivered", "Cancelled"],
          },
        },
      }),

      // Payments received during the last 7 days
      prisma.payment.findMany({
        where: {
          paymentDate: {
            gte: sevenDaysStart,
            lt: tomorrowStart,
          },
        },
        select: {
          amount: true,
          paymentDate: true,
        },
      }),

      // Latest 5 spectacle orders
      prisma.spectacleOrder.findMany({
        take: 5,
        orderBy: {
          orderDate: "desc",
        },
        include: {
          customer: {
            select: {
              name: true,
              phone: true,
            },
          },
        },
      }),

      // Active frame variants
      prisma.frameVariant.findMany({
        where: {
          isActive: true,
          frame: {
            isActive: true,
          },
        },
        include: {
          frame: {
            select: {
              brand: true,
              model: true,
            },
          },
        },
      }),

      // Total spectacle orders
      prisma.spectacleOrder.count(),

      // Bills and their recorded payments
      prisma.bill.findMany({
        where: {
          status: {
            notIn: ["Draft", "Cancelled"],
          },
        },
        select: {
          totalAmount: true,
          payments: {
            select: {
              amount: true,
            },
          },
        },
      }),
    ]);

    // Calculate outstanding bill balances
    const pendingBillBalances = bills.map((bill) => {
      const paidAmount = bill.payments.reduce(
        (total, payment) => total + payment.amount,
        0
      );

      return Math.max(0, bill.totalAmount - paidAmount);
    });

    const pendingBillBalance = pendingBillBalances.reduce(
      (total, balance) => total + balance,
      0
    );

    const pendingBillsCount = pendingBillBalances.filter(
      (balance) => balance > 0
    ).length;

    // Calculate today's sales from actual payments
    const todaySales = payments
      .filter(
        (payment) =>
          payment.paymentDate >= todayStart &&
          payment.paymentDate < tomorrowStart
      )
      .reduce((total, payment) => total + payment.amount, 0);

    // Prepare the last 7 days of sales data
    const salesByDay = new Map<string, number>();

    for (let i = 0; i < 7; i++) {
      const date = new Date(sevenDaysStart);
      date.setDate(date.getDate() + i);

      salesByDay.set(getDateKey(date), 0);
    }

    for (const payment of payments) {
      const key = getDateKey(payment.paymentDate);

      if (salesByDay.has(key)) {
        salesByDay.set(
          key,
          (salesByDay.get(key) ?? 0) + payment.amount
        );
      }
    }

    const salesOverview = Array.from(
      salesByDay.entries()
    ).map(([date, amount]) => {
      const parsedDate = new Date(`${date}T00:00:00`);

      return {
        date,
        label: parsedDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
        }),
        amount: Math.round(amount * 100) / 100,
      };
    });

    // Find frames that have reached their reorder level
    const lowStockFrames = frameVariants
      .map((variant) => ({
        id: variant.id,
        brand: variant.frame.brand,
        model: variant.frame.model,
        color: variant.color,
        size: variant.size,
        availableQuantity:
          variant.physicalQuantity - variant.reservedQuantity,
        reorderLevel: variant.reorderLevel,
      }))
      .filter(
        (variant) =>
          variant.availableQuantity <= variant.reorderLevel
      )
      .sort(
        (a, b) =>
          a.availableQuantity - b.availableQuantity
      )
      .slice(0, 5);

    return {
      summary: {
        todaySales: Math.round(todaySales * 100) / 100,
        totalCustomers,
        todayExaminations,
        pendingOrders,
        totalOrders,
        pendingBillBalance:
          Math.round(pendingBillBalance * 100) / 100,
        pendingBillsCount,
      },

      salesOverview,
      recentOrders,
      lowStockFrames,
    };
  });
}
