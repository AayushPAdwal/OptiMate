
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";
import { randomUUID } from "node:crypto";

type LaboratoryPayload = {
  id: string;
  name: string;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  notes?: string | null;
};

type UpdateLaboratoryPayload = {
  id: string;
} & Partial<Omit<LaboratoryPayload, "id">>;

type LaboratoryJobPayload = {
  id: string;
  orderId: string;
  orderItemId?: string | null;
  laboratoryId: string;
  sentDate?: string | Date | null;
  expectedReturnDate?: string | Date | null;
  status?: string;
  labCharges?: number;
  notes?: string | null;
};

type UpdateLaboratoryJobPayload = {
  id: string;
} & Partial<
  Omit<LaboratoryJobPayload, "id">
> & {
  qualityCheckNotes?: string | null;
};

const VALID_JOB_STATUSES = [
  "Pending",
  "Sent to Lab",
  "In Progress",
  "Received",
  "Quality Check",
  "Completed",
  "Cancelled",
];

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

function validateJobStatus(status: string) {
  if (!VALID_JOB_STATUSES.includes(status)) {
    throw new Error("Invalid laboratory job status.");
  }
}

function validateMoney(value: number, field: string) {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a valid non-negative amount.`);
  }
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function generateJobNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const uniquePart = randomUUID().slice(0, 8).toUpperCase();

  return `LAB-${date}-${uniquePart}`;
}

function includeJobDetails() {
  return {
    laboratory: true,
    order: {
      include: {
        customer: true,
      },
    },
    orderItem: true,
    history: {
      orderBy: {
        changedAt: "desc" as const,
      },
    },
  };
}

export function registerLaboratoryHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // GET ALL LABORATORIES
  ipcMain.handle("laboratories:getAll", async () => {
    return prisma.laboratory.findMany({
      orderBy: {
        name: "asc",
      },
    });
  });

  // GET ACTIVE LABORATORIES
  ipcMain.handle("laboratories:getActive", async () => {
    return prisma.laboratory.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  });

  // CREATE LABORATORY
  ipcMain.handle(
    "laboratories:create",
    async (_event, data: LaboratoryPayload) => {
      if (!data.id) {
        throw new Error("Laboratory ID is required.");
      }

      const name = data.name?.trim();

      if (!name) {
        throw new Error("Laboratory name is required.");
      }

      return prisma.laboratory.create({
        data: {
          id: data.id,
          name,
          contactPerson: data.contactPerson?.trim() || null,
          phone: data.phone?.trim() || null,
          email: data.email?.trim() || null,
          address: data.address?.trim() || null,
          notes: data.notes?.trim() || null,
        },
      });
    }
  );

  // UPDATE LABORATORY
  ipcMain.handle(
    "laboratories:update",
    async (_event, data: UpdateLaboratoryPayload) => {
      if (!data.id) {
        throw new Error("Laboratory ID is required.");
      }

      if (data.name !== undefined && !data.name.trim()) {
        throw new Error("Laboratory name is required.");
      }

      return prisma.laboratory.update({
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
          ...(data.notes !== undefined && {
            notes: data.notes?.trim() || null,
          }),
        },
      });
    }
  );

  // ACTIVATE / DEACTIVATE LABORATORY
  ipcMain.handle(
    "laboratories:updateStatus",
    async (_event, data: { id: string; isActive: boolean }) => {
      if (!data.id) {
        throw new Error("Laboratory ID is required.");
      }

      return prisma.laboratory.update({
        where: {
          id: data.id,
        },
        data: {
          isActive: data.isActive,
        },
      });
    }
  );

  // GET ALL LABORATORY JOBS
  ipcMain.handle("laboratoryJobs:getAll", async () => {
    return prisma.laboratoryJob.findMany({
      include: {
        ...includeJobDetails(),
      },
      orderBy: [
        {
          createdAt: "desc",
        },
      ],
    });
  });

  // GET JOBS BY ORDER
  ipcMain.handle(
    "laboratoryJobs:getByOrder",
    async (_event, orderId: string) => {
      if (!orderId) {
        throw new Error("Order ID is required.");
      }

      return prisma.laboratoryJob.findMany({
        where: {
          orderId,
        },
        include: includeJobDetails(),
        orderBy: {
          createdAt: "desc",
        },
      });
    }
  );

  // GET SINGLE LABORATORY JOB
  ipcMain.handle(
    "laboratoryJobs:getById",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Laboratory job ID is required.");
      }

      return prisma.laboratoryJob.findUnique({
        where: {
          id,
        },
        include: includeJobDetails(),
      });
    }
  );

  // CREATE LABORATORY JOB
  ipcMain.handle(
    "laboratoryJobs:create",
    async (_event, data: LaboratoryJobPayload) => {
      if (!data.id || !data.orderId || !data.laboratoryId) {
        throw new Error("Required laboratory job details are missing.");
      }

      const status = data.status ?? "Pending";
      validateJobStatus(status);

      const labCharges = roundMoney(data.labCharges ?? 0);
      validateMoney(labCharges, "Laboratory charges");

      const sentDate = convertDate(data.sentDate);
      const expectedReturnDate = convertDate(data.expectedReturnDate);

      if (
        sentDate &&
        expectedReturnDate &&
        expectedReturnDate < sentDate
      ) {
        throw new Error(
          "Expected return date cannot be before the sent date."
        );
      }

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

if (order.status !== "Pending") {
  throw new Error(
    "Laboratory jobs can only be created for Pending orders."
  );
}

        const laboratory = await tx.laboratory.findUnique({
          where: {
            id: data.laboratoryId,
          },
          select: {
            id: true,
            isActive: true,
          },
        });

        if (!laboratory) {
          throw new Error("Laboratory not found.");
        }

        if (!laboratory.isActive) {
          throw new Error("This laboratory is inactive.");
        }

        if (data.orderItemId) {
          const orderItem = await tx.orderItem.findFirst({
            where: {
              id: data.orderItemId,
              orderId: data.orderId,
            },
            select: {
              id: true,
            },
          });

          if (!orderItem) {
            throw new Error(
              "Selected order item does not belong to this order."
            );
          }
        }

        const job = await tx.laboratoryJob.create({
          data: {
            id: data.id,
            jobNumber: generateJobNumber(),
            orderId: data.orderId,
            orderItemId: data.orderItemId || null,
            laboratoryId: data.laboratoryId,
            sentDate,
            expectedReturnDate,
            status,
            labCharges,
            notes: data.notes?.trim() || null,
          },
        });

        await tx.laboratoryJobHistory.create({
          data: {
            id: randomUUID(),
            laboratoryJobId: job.id,
            previousStatus: null,
            newStatus: status,
            remarks: "Laboratory job created.",
          },
        });

        return tx.laboratoryJob.findUniqueOrThrow({
          where: {
            id: job.id,
          },
          include: includeJobDetails(),
        });
      });
    }
  );

  // UPDATE LABORATORY JOB DETAILS
  ipcMain.handle(
    "laboratoryJobs:update",
    async (_event, data: UpdateLaboratoryJobPayload) => {
      if (!data.id) {
        throw new Error("Laboratory job ID is required.");
      }

      const existing = await prisma.laboratoryJob.findUnique({
        where: {
          id: data.id,
        },
      });

      if (!existing) {
        throw new Error("Laboratory job not found.");
      }

      const orderId = data.orderId ?? existing.orderId;
      const orderItemId =
        data.orderItemId !== undefined
          ? data.orderItemId
          : existing.orderItemId;

      const sentDate =
        data.sentDate !== undefined
          ? convertDate(data.sentDate)
          : existing.sentDate;

      const expectedReturnDate =
        data.expectedReturnDate !== undefined
          ? convertDate(data.expectedReturnDate)
          : existing.expectedReturnDate;

      if (
        sentDate &&
        expectedReturnDate &&
        expectedReturnDate < sentDate
      ) {
        throw new Error(
          "Expected return date cannot be before the sent date."
        );
      }

      if (data.status !== undefined) {
        validateJobStatus(data.status);
      }

      if (data.labCharges !== undefined) {
        validateMoney(data.labCharges, "Laboratory charges");
      }

      return prisma.$transaction(async (tx) => {
        if (data.orderId !== undefined || data.orderItemId !== undefined) {
          if (orderItemId) {
            const orderItem = await tx.orderItem.findFirst({
              where: {
                id: orderItemId,
                orderId,
              },
              select: {
                id: true,
              },
            });

            if (!orderItem) {
              throw new Error(
                "Selected order item does not belong to this order."
              );
            }
          }
        }

        if (data.laboratoryId !== undefined) {
          const laboratory = await tx.laboratory.findUnique({
            where: {
              id: data.laboratoryId,
            },
            select: {
              id: true,
              isActive: true,
            },
          });

          if (!laboratory) {
            throw new Error("Laboratory not found.");
          }

          if (!laboratory.isActive) {
            throw new Error("This laboratory is inactive.");
          }
        }

        const updated = await tx.laboratoryJob.update({
          where: {
            id: data.id,
          },
          data: {
            ...(data.orderId !== undefined && {
              orderId: data.orderId,
            }),
            ...(data.orderItemId !== undefined && {
              orderItemId: data.orderItemId || null,
            }),
            ...(data.laboratoryId !== undefined && {
              laboratoryId: data.laboratoryId,
            }),
            ...(data.sentDate !== undefined && {
              sentDate,
            }),
            ...(data.expectedReturnDate !== undefined && {
              expectedReturnDate,
            }),
            ...(data.status !== undefined && {
              status: data.status,
            }),
            ...(data.labCharges !== undefined && {
              labCharges: roundMoney(data.labCharges),
            }),
            ...(data.notes !== undefined && {
              notes: data.notes?.trim() || null,
            }),
            ...(data.qualityCheckNotes !== undefined && {
              qualityCheckNotes:
                data.qualityCheckNotes?.trim() || null,
            }),
          },
          include: includeJobDetails(),
        });

        if (
          data.status !== undefined &&
          data.status !== existing.status
        ) {
          await tx.laboratoryJobHistory.create({
            data: {
              id: randomUUID(),
              laboratoryJobId: existing.id,
              previousStatus: existing.status,
              newStatus: data.status,
              remarks: "Status changed while updating job details.",
            },
          });
        }

        return tx.laboratoryJob.findUniqueOrThrow({
          where: {
            id: updated.id,
          },
          include: includeJobDetails(),
        });
      });
    }
  );

  // UPDATE JOB STATUS
  ipcMain.handle(
    "laboratoryJobs:updateStatus",
    async (
      _event,
      data: {
        id: string;
        status: string;
        remarks?: string | null;
      }
    ) => {
      if (!data.id) {
        throw new Error("Laboratory job ID is required.");
      }

      validateJobStatus(data.status);

      return prisma.$transaction(async (tx) => {
        const existing = await tx.laboratoryJob.findUnique({
          where: {
            id: data.id,
          },
        });

        if (!existing) {
          throw new Error("Laboratory job not found.");
        }

        if (existing.status === data.status) {
          return tx.laboratoryJob.findUniqueOrThrow({
            where: {
              id: data.id,
            },
            include: includeJobDetails(),
          });
        }

        const now = new Date();

        await tx.laboratoryJob.update({
          where: {
            id: data.id,
          },
          data: {
            status: data.status,
            ...(data.status === "Sent to Lab" &&
              !existing.sentDate && {
                sentDate: now,
              }),
            ...(data.status === "Received" && {
              receivedDate: now,
            }),
          },
        });
// Automatically move the spectacle order to In Progress
// when its laboratory job is sent to the lab.
if (data.status === "Sent to Lab") {
  await tx.spectacleOrder.updateMany({
    where: {
      id: existing.orderId,
      status: {
        notIn: ["Cancelled", "Delivered"],
      },
    },
    data: {
      status: "In Progress",
    },
  });
}

// Automatically move the spectacle order to Ready
// when all its non-cancelled laboratory jobs are completed.
if (data.status === "Completed") {
  const remainingJobs = await tx.laboratoryJob.findMany({
    where: {
      orderId: existing.orderId,
      status: {
        not: "Cancelled",
      },
    },
    select: {
      status: true,
    },
  });

  const allJobsCompleted =
    remainingJobs.length > 0 &&
    remainingJobs.every((job) => job.status === "Completed");

  if (allJobsCompleted) {
    await tx.spectacleOrder.updateMany({
      where: {
        id: existing.orderId,
        status: {
          notIn: ["Cancelled", "Delivered"],
        },
      },
      data: {
        status: "Ready",
      },
    });
  }
}
        await tx.laboratoryJobHistory.create({
          data: {
            id: randomUUID(),
            laboratoryJobId: data.id,
            previousStatus: existing.status,
            newStatus: data.status,
            remarks: data.remarks?.trim() || null,
          },
        });

        return tx.laboratoryJob.findUniqueOrThrow({
          where: {
            id: data.id,
          },
          include: includeJobDetails(),
        });
      });
    }
  );

  // DELETE LABORATORY JOB
  ipcMain.handle(
    "laboratoryJobs:delete",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Laboratory job ID is required.");
      }

      return prisma.laboratoryJob.delete({
        where: {
          id,
        },
      });
    }
  );
}
