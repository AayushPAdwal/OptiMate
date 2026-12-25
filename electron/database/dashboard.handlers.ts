
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

type DashboardDateRange =
  | "TODAY"
  | "THIS_WEEK"
  | "THIS_MONTH"
  | "THIS_YEAR";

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

function getMonthKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
}

function getDashboardPeriod(range: DashboardDateRange, today: Date) {
  const start = getStartOfDay(today);
  const end = new Date(start);
  const useMonthlyBuckets = range === "THIS_YEAR";

  switch (range) {
    case "TODAY":
      end.setDate(end.getDate() + 1);
      break;

    case "THIS_WEEK": {
      const daysSinceMonday = (start.getDay() + 6) % 7;
      start.setDate(start.getDate() - daysSinceMonday);
      end.setTime(start.getTime());
      end.setDate(end.getDate() + 7);
      break;
    }

    case "THIS_MONTH":
      start.setDate(1);
      end.setFullYear(start.getFullYear(), start.getMonth() + 1, 1);
      break;

    case "THIS_YEAR":
      start.setMonth(0, 1);
      end.setFullYear(start.getFullYear() + 1, 0, 1);
      break;
  }

  return { start, end, useMonthlyBuckets };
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

    // Read the saved Dashboard date-range preference.
    const savedSettings = await prisma.generalSettings.findUnique({
      where: { id: "default" },
      select: { dashboardDateRange: true },
    });

    const allowedRanges: DashboardDateRange[] = [
      "TODAY",
      "THIS_WEEK",
      "THIS_MONTH",
      "THIS_YEAR",
    ];

    const savedRange = savedSettings?.dashboardDateRange;

    const dashboardDateRange: DashboardDateRange =
      allowedRanges.includes(savedRange as DashboardDateRange)
        ? (savedRange as DashboardDateRange)
        : "THIS_MONTH";

    const period = getDashboardPeriod(dashboardDateRange, today);

    const allPaymentDates = await prisma.payment.findMany({
  select: {
    amount: true,
    paymentDate: true,
  },
  orderBy: {
    paymentDate: "desc",
  },
});


    const [
      newCustomers,
      todayExaminations,
      pendingOrders,
      payments,
      recentOrders,
      frameVariants,
      totalOrders,
      bills,
    ] = await Promise.all([
      // New customers created during the selected Dashboard period
prisma.customer.count({
  where: {
    createdAt: {
      gte: period.start,
      lt: period.end,
    },
  },
}),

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

      // Payments received during the selected Dashboard period
      prisma.payment.findMany({
        where: {
          paymentDate: {
            gte: period.start,
            lt: period.end,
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

    // Calculate sales during the selected period
    const selectedPeriodSales = payments.reduce(
      (total, payment) => total + payment.amount,
      0
    );
    

    // Prepare the selected period's sales chart buckets
    const salesByPeriod = new Map<string, number>();

    const currentBucket = new Date(period.start);

    while (currentBucket < period.end) {
      const key = period.useMonthlyBuckets
        ? getMonthKey(currentBucket)
        : getDateKey(currentBucket);

      salesByPeriod.set(key, 0);

      if (period.useMonthlyBuckets) {
        currentBucket.setMonth(currentBucket.getMonth() + 1);
      } else {
        currentBucket.setDate(currentBucket.getDate() + 1);
      }
    }

    // Add received payments to their corresponding buckets
    for (const payment of payments) {
      const key = period.useMonthlyBuckets
        ? getMonthKey(payment.paymentDate)
        : getDateKey(payment.paymentDate);

      if (salesByPeriod.has(key)) {
        salesByPeriod.set(
          key,
          (salesByPeriod.get(key) ?? 0) + payment.amount
        );
      }
    }

    const salesOverview = Array.from(
      salesByPeriod.entries()
    ).map(([date, amount]) => {
      const parsedDate = period.useMonthlyBuckets
        ? new Date(`${date}-01T00:00:00`)
        : new Date(`${date}T00:00:00`);

      return {
        date,
        label: period.useMonthlyBuckets
          ? parsedDate.toLocaleDateString("en-IN", {
              month: "short",
            })
          : parsedDate.toLocaleDateString("en-IN", {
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
    model: variant.model,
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
        selectedPeriodSales:
          Math.round(selectedPeriodSales * 100) / 100,
        newCustomers,
        todayExaminations,
        pendingOrders,
        totalOrders,
        pendingBillBalance:
          Math.round(pendingBillBalance * 100) / 100,
        pendingBillsCount,
      },

      dashboardDateRange,
      salesOverview,
      recentOrders,
      lowStockFrames,
    };
  });
}
