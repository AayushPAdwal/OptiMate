
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  Users,
  Plus,
  Search,
  X,
  Pencil,
  RefreshCw,
} from "lucide-react";
import "./Appointments.css";

type Appointment = Awaited<
  ReturnType<typeof window.appointmentAPI.getAll>
>[number];

type Customer = Awaited<
  ReturnType<typeof window.customerAPI.getAll>
>[number];

type AppointmentForm = {
  customerId: string;
  appointmentDate: string;
  endDate: string;
  appointmentType: string;
  reason: string;
  notes: string;
};

const appointmentTypes = [
  "Eye Examination",
  "Follow-up",
  "Contact Lens Consultation",
  "Frame Selection",
  "Repair / Adjustment",
  "Other",
];

const statuses = [
  "Scheduled",
  "Confirmed",
  "Completed",
  "Cancelled",
  "No Show",
];

function toDateTimeInput(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function formatDate(value: Date | string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: Date | string) {
  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDefaultForm(): AppointmentForm {
  const start = new Date();
  start.setMinutes(Math.ceil(start.getMinutes() / 15) * 15, 0, 0);

  const end = new Date(start);
  end.setMinutes(end.getMinutes() + 30);

  return {
    customerId: "",
    appointmentDate: toDateTimeInput(start),
    endDate: toDateTimeInput(end),
    appointmentType: "Eye Examination",
    reason: "",
    notes: "",
  };
}

function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AppointmentForm>(getDefaultForm());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
  setLoading(true);
  setError("");

  try {
    const appointmentData = await window.appointmentAPI.getAll();
    setAppointments(appointmentData);
  } catch (err) {
    console.error("Failed to load appointments:", err);
    setError("Unable to load appointments.");
  }

  try {
    const customerData = await window.customerAPI.getAll();

    console.log("Customers returned by API:", customerData);

    if (Array.isArray(customerData)) {
      setCustomers(customerData);
      console.log("Customers loaded:", customerData.length);
    } else {
      console.error("Customer API did not return an array:", customerData);
      setCustomers([]);
      setError("Customer data was returned in an unexpected format.");
    }
  } catch (err) {
    console.error("Failed to load customers:", err);
    setError("Unable to load customers. Please try again.");
  }

  setLoading(false);
};

  useEffect(() => {
    void loadData();
  }, []);

  const today = new Date();
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);

  const todayAppointments = appointments.filter((appointment) => {
    const date = new Date(appointment.appointmentDate);
    return (
      date >= todayStart &&
      date < tomorrowStart &&
      !["Cancelled", "No Show"].includes(appointment.status)
    );
  }).length;

  const upcomingAppointments = appointments.filter((appointment) => {
    return (
      new Date(appointment.appointmentDate) >= todayStart &&
      !["Cancelled", "Completed", "No Show"].includes(appointment.status)
    );
  }).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  const filteredAppointments = useMemo(() => {
    const term = search.trim().toLowerCase();

    return appointments
      .filter((appointment) => {
        const customerName = appointment.customer?.name ?? "";
        const customerPhone = appointment.customer?.phone ?? "";

        const matchesSearch =
          !term ||
          appointment.appointmentNumber.toLowerCase().includes(term) ||
          customerName.toLowerCase().includes(term) ||
          customerPhone.toLowerCase().includes(term) ||
          appointment.appointmentType.toLowerCase().includes(term);

        const matchesStatus =
          statusFilter === "All" || appointment.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(a.appointmentDate).getTime() -
          new Date(b.appointmentDate).getTime()
      );
  }, [appointments, search, statusFilter]);

  const openNewForm = () => {
    setEditingId(null);
    setForm(getDefaultForm());
    setError("");
    setShowForm(true);
  };

  const openEditForm = (appointment: Appointment) => {
    setEditingId(appointment.id);
    setForm({
      customerId: appointment.customerId,
      appointmentDate: toDateTimeInput(
        new Date(appointment.appointmentDate)
      ),
      endDate: toDateTimeInput(new Date(appointment.endDate)),
      appointmentType: appointment.appointmentType,
      reason: appointment.reason ?? "",
      notes: appointment.notes ?? "",
    });
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;
    setShowForm(false);
    setEditingId(null);
    setError("");
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.customerId) {
      setError("Please select a customer.");
      return;
    }

    const start = new Date(form.appointmentDate);
    const end = new Date(form.endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      setError("Please enter valid appointment dates and times.");
      return;
    }

    if (end <= start) {
      setError("End time must be after start time.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await window.appointmentAPI.update({
          id: editingId,
          appointmentDate: start,
          endDate: end,
          appointmentType: form.appointmentType,
          reason: form.reason,
          notes: form.notes,
        });
      } else {
        await window.appointmentAPI.create({
          id: crypto.randomUUID(),
          appointmentNumber: `APT-${Date.now()}`,
          customerId: form.customerId,
          appointmentDate: start,
          endDate: end,
          appointmentType: form.appointmentType,
          status: "Scheduled",
          reason: form.reason,
          notes: form.notes,
        });
      }

      setShowForm(false);
      setEditingId(null);
      await loadData();
    } catch (err) {
      console.error("Failed to save appointment:", err);
      setError(
        err instanceof Error ? err.message : "Unable to save appointment."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await window.appointmentAPI.updateStatus({ id, status });
      await loadData();
    } catch (err) {
      console.error("Failed to update appointment status:", err);
      window.alert(
        err instanceof Error ? err.message : "Unable to update status."
      );
    }
  };

  return (
    <section className="appointments-page">
      <div className="appointments-heading">
        <div>
          <h1>Appointments</h1>
          <p>Schedule and manage customer visits.</p>
        </div>

        <button className="appointment-primary-btn" onClick={openNewForm}>
          <Plus size={18} />
          New Appointment
        </button>
      </div>

      <div className="appointment-stats">
        <div className="appointment-stat-card">
          <div className="appointment-stat-icon blue">
            <CalendarDays size={21} />
          </div>
          <div>
            <span>Today's Appointments</span>
            <strong>{todayAppointments}</strong>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Upcoming Appointments</span>
            <strong>{upcomingAppointments}</strong>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Completed Appointments</span>
            <strong>{completedAppointments}</strong>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon purple">
            <Users size={21} />
          </div>
          <div>
            <span>Total Appointments</span>
            <strong>{appointments.length}</strong>
          </div>
        </div>
      </div>

      <div className="appointments-panel">
        <div className="appointments-toolbar">
          <div className="appointment-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search appointment, customer or phone..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            className="appointment-refresh-btn"
            onClick={() => void loadData()}
            title="Refresh appointments"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {error && !showForm && (
          <div className="appointment-error">{error}</div>
        )}

        {loading ? (
          <div className="appointment-empty">Loading appointments...</div>
        ) : filteredAppointments.length === 0 ? (
          <div className="appointment-empty">
            <CalendarDays size={38} />
            <h3>No appointments found</h3>
            <p>
              {search || statusFilter !== "All"
                ? "Try changing your search or filter."
                : "Create your first appointment to get started."}
            </p>
            {!search && statusFilter === "All" && (
              <button
                className="appointment-primary-btn"
                onClick={openNewForm}
              >
                <Plus size={17} />
                Add Appointment
              </button>
            )}
          </div>
        ) : (
          <div className="appointments-table-wrap">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Appointment</th>
                  <th>Customer</th>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>
                      <strong>{appointment.appointmentNumber}</strong>
                    </td>
                    <td>
                      <strong>
                        {appointment.customer?.name ?? "Unknown customer"}
                      </strong>
                      <small>{appointment.customer?.phone ?? "—"}</small>
                    </td>
                    <td>
                      <strong>
                        {formatDate(appointment.appointmentDate)}
                      </strong>
                      <small>
                        {formatTime(appointment.appointmentDate)} –{" "}
                        {formatTime(appointment.endDate)}
                      </small>
                    </td>
                    <td>{appointment.appointmentType}</td>
                    <td>
                      <select
                        className={`appointment-status status-${appointment.status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        value={appointment.status}
                        onChange={(event) =>
                          void handleStatusChange(
                            appointment.id,
                            event.target.value
                          )
                        }
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className="appointment-icon-btn"
                        onClick={() => openEditForm(appointment)}
                        title="Edit or reschedule"
                      >
                        <Pencil size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="appointment-modal-backdrop">
          <div className="appointment-modal">
            <div className="appointment-modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Appointment" : "New Appointment"}
                </h2>
                <p>
                  {editingId
                    ? "Update appointment details or reschedule."
                    : "Enter the details to schedule a customer visit."}
                </p>
              </div>
              <button
                className="appointment-icon-btn"
                onClick={closeForm}
                disabled={saving}
                title="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="appointment-form-body">
                <label>
                  Customer *
                  <select
                    required
                    value={form.customerId}
                    onChange={(event) =>
                      setForm({ ...form, customerId: event.target.value })
                    }
                    disabled={Boolean(editingId)}
                  >
                    <option value="">Select customer</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name} — {customer.phone}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Appointment Type *
                  <select
                    required
                    value={form.appointmentType}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        appointmentType: event.target.value,
                      })
                    }
                  >
                    {appointmentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="appointment-form-row">
                  <label>
                    Start Date & Time *
                    <input
                      type="datetime-local"
                      required
                      value={form.appointmentDate}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          appointmentDate: event.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    End Date & Time *
                    <input
                      type="datetime-local"
                      required
                      value={form.endDate}
                      onChange={(event) =>
                        setForm({ ...form, endDate: event.target.value })
                      }
                    />
                  </label>
                </div>

                <label>
                  Reason for Visit
                  <input
                    value={form.reason}
                    onChange={(event) =>
                      setForm({ ...form, reason: event.target.value })
                    }
                    placeholder="e.g. Blurred vision, routine check-up"
                  />
                </label>

                <label>
                  Notes
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(event) =>
                      setForm({ ...form, notes: event.target.value })
                    }
                    placeholder="Additional appointment notes..."
                  />
                </label>

                {error && <div className="appointment-error">{error}</div>}
              </div>

              <div className="appointment-modal-footer">
                <button
                  type="button"
                  className="appointment-secondary-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="appointment-primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Appointment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Appointments;
