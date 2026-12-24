
import type { IpcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

type AppointmentPayload = {
  id: string;
  appointmentNumber: string;
  customerId: string;
  appointmentDate: string | Date;
  endDate: string | Date;
  appointmentType: string;
  status?: string;
  reason?: string | null;
  notes?: string | null;
};

type UpdateAppointmentPayload = {
  id: string;
} & Partial<Omit<AppointmentPayload, "id" | "appointmentNumber">>;

const VALID_STATUSES = [
  "Scheduled",
  "Confirmed",
  "Completed",
  "Cancelled",
  "No Show",
];

function convertDate(value: string | Date): Date {
  return value instanceof Date ? value : new Date(value);
}

function validateDate(date: Date, fieldName: string) {
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ${fieldName}.`);
  }
}

async function checkAppointmentConflict(
  prisma: PrismaClient,
  customerId: string,
  appointmentDate: Date,
  endDate: Date,
  excludeId?: string
) {
  const conflict = await prisma.appointment.findFirst({
    where: {
      customerId,
      status: {
        notIn: ["Cancelled", "Completed", "No Show"],
      },
      appointmentDate: {
        lt: endDate,
      },
      endDate: {
        gt: appointmentDate,
      },
      ...(excludeId && {
        id: { not: excludeId },
      }),
    },
  });

  if (conflict) {
    throw new Error(
      `This customer already has an appointment during this time. Existing appointment: ${conflict.appointmentNumber}`
    );
  }
}

export function registerAppointmentHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // GET ALL APPOINTMENTS
  ipcMain.handle(
    "appointments:getAll",
    async () => {
      return prisma.appointment.findMany({
        include: {
          customer: true,
        },
        orderBy: {
          appointmentDate: "asc",
        },
      });
    }
  );

  // GET APPOINTMENTS BY CUSTOMER
  ipcMain.handle(
    "appointments:getByCustomer",
    async (_event, customerId: string) => {
      if (!customerId) {
        throw new Error("Customer ID is required.");
      }

      return prisma.appointment.findMany({
        where: { customerId },
        orderBy: {
          appointmentDate: "desc",
        },
      });
    }
  );

  // GET APPOINTMENT BY ID
  ipcMain.handle(
    "appointments:getById",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Appointment ID is required.");
      }

      return prisma.appointment.findUnique({
        where: { id },
        include: {
          customer: true,
        },
      });
    }
  );

  // CREATE APPOINTMENT
  ipcMain.handle(
    "appointments:create",
    async (_event, data: AppointmentPayload) => {
      if (!data.id || !data.appointmentNumber || !data.customerId) {
        throw new Error("Required appointment details are missing.");
      }

      if (!data.appointmentType?.trim()) {
        throw new Error("Appointment type is required.");
      }

      const appointmentDate = convertDate(data.appointmentDate);
      const endDate = convertDate(data.endDate);

      validateDate(appointmentDate, "appointment date");
      validateDate(endDate, "appointment end time");

      if (endDate <= appointmentDate) {
        throw new Error("Appointment end time must be after start time.");
      }

      const customer = await prisma.customer.findUnique({
        where: { id: data.customerId },
        select: { id: true },
      });

      if (!customer) {
        throw new Error("Customer not found.");
      }

      const status = data.status ?? "Scheduled";

      if (!VALID_STATUSES.includes(status)) {
        throw new Error("Invalid appointment status.");
      }

      await checkAppointmentConflict(
        prisma,
        data.customerId,
        appointmentDate,
        endDate
      );

      return prisma.appointment.create({
        data: {
          id: data.id,
          appointmentNumber: data.appointmentNumber,
          customerId: data.customerId,
          appointmentDate,
          endDate,
          appointmentType: data.appointmentType.trim(),
          status,
          reason: data.reason?.trim() || null,
          notes: data.notes?.trim() || null,
        },
        include: {
          customer: true,
        },
      });
    }
  );

  // UPDATE / RESCHEDULE APPOINTMENT
  ipcMain.handle(
    "appointments:update",
    async (_event, data: UpdateAppointmentPayload) => {
      if (!data.id) {
        throw new Error("Appointment ID is required.");
      }

      const existing = await prisma.appointment.findUnique({
        where: { id: data.id },
      });

      if (!existing) {
        throw new Error("Appointment not found.");
      }

      const appointmentDate =
        data.appointmentDate !== undefined
          ? convertDate(data.appointmentDate)
          : existing.appointmentDate;

      const endDate =
        data.endDate !== undefined
          ? convertDate(data.endDate)
          : existing.endDate;

      validateDate(appointmentDate, "appointment date");
      validateDate(endDate, "appointment end time");

      if (endDate <= appointmentDate) {
        throw new Error("Appointment end time must be after start time.");
      }

      if (
        data.appointmentType !== undefined &&
        !data.appointmentType.trim()
      ) {
        throw new Error("Appointment type is required.");
      }

      if (
        data.status !== undefined &&
        !VALID_STATUSES.includes(data.status)
      ) {
        throw new Error("Invalid appointment status.");
      }

      const customerId = existing.customerId;

      const nextStatus = data.status ?? existing.status;

      if (!["Cancelled", "Completed", "No Show"].includes(nextStatus)) {
        await checkAppointmentConflict(
          prisma,
          customerId,
          appointmentDate,
          endDate,
          data.id
        );
      }

      return prisma.appointment.update({
        where: { id: data.id },
        data: {
          ...(data.appointmentDate !== undefined && {
            appointmentDate,
          }),
          ...(data.endDate !== undefined && {
            endDate,
          }),
          ...(data.appointmentType !== undefined && {
            appointmentType: data.appointmentType.trim(),
          }),
          ...(data.status !== undefined && {
            status: data.status,
          }),
          ...(data.reason !== undefined && {
            reason: data.reason?.trim() || null,
          }),
          ...(data.notes !== undefined && {
            notes: data.notes?.trim() || null,
          }),
        },
        include: {
          customer: true,
        },
      });
    }
  );

  // UPDATE APPOINTMENT STATUS
  ipcMain.handle(
    "appointments:updateStatus",
    async (_event, data: { id: string; status: string }) => {
      if (!data.id) {
        throw new Error("Appointment ID is required.");
      }

      if (!VALID_STATUSES.includes(data.status)) {
        throw new Error("Invalid appointment status.");
      }

      return prisma.appointment.update({
        where: { id: data.id },
        data: {
          status: data.status,
        },
        include: {
          customer: true,
        },
      });
    }
  );

  // DELETE APPOINTMENT
  ipcMain.handle(
    "appointments:delete",
    async (_event, id: string) => {
      if (!id) {
        throw new Error("Appointment ID is required.");
      }

      return prisma.appointment.delete({
        where: { id },
      });
    }
  );
}
