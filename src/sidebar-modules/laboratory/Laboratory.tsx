
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlaskConical,
  Plus,
  Search,
  RefreshCw,
  Clock,
  CheckCircle2,
  Send,
  X,
  Building2,
} from "lucide-react";

import "./Laboratory.css";
type LaboratoryRecord = Awaited<
  ReturnType<typeof window.laboratoryAPI.getAllLaboratories>
>[number];

type LaboratoryJobRecord = Awaited<
  ReturnType<typeof window.laboratoryAPI.getAllJobs>
>[number];

type LaboratoryJobStatus = LaboratoryJobRecord["status"];

const JOB_STATUSES: LaboratoryJobStatus[] = [
  "Pending",
  "Sent to Lab",
  "In Progress",
  "Received",
  "Quality Check",
  "Completed",
  "Cancelled",
];

type Order = Awaited<ReturnType<typeof window.orderAPI.getAll>>[number];



type JobForm = {
  orderId: string;
  orderItemId: string;
  laboratoryId: string;
  expectedReturnDate: string;
  labCharges: string;
  notes: string;
};

type LabForm = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

const emptyJobForm: JobForm = {
  orderId: "",
  orderItemId: "",
  laboratoryId: "",
  expectedReturnDate: "",
  labCharges: "0",
  notes: "",
};

const emptyLabForm: LabForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  notes: "",
};

function formatDate(value: string | Date | null | undefined) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Laboratory() {
  const [jobs, setJobs] = useState<LaboratoryJobRecord[]>([]);
const [laboratories, setLaboratories] = useState<LaboratoryRecord[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
 

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showJobModal, setShowJobModal] = useState(false);
  const [showLabModal, setShowLabModal] = useState(false);

  const [jobForm, setJobForm] = useState<JobForm>(emptyJobForm);
  const [labForm, setLabForm] = useState<LabForm>(emptyLabForm);

  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const [jobsData, labsData, ordersData,] =
  await Promise.all([
    window.laboratoryAPI.getAllJobs(),
    window.laboratoryAPI.getAllLaboratories(),
    window.orderAPI.getAll(),
    window.lensPurchaseAPI.getAllPurchases(),
  ]);

setJobs(jobsData);
setLaboratories(labsData);
setOrders(ordersData);
    } catch (error) {
      console.error("Failed to load laboratory data:", error);
      alert("Unable to load laboratory data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const activeLaboratories = useMemo(
    () => laboratories.filter((lab) => lab.isActive),
    [laboratories]
  );

  const pendingOrders = useMemo(() => {
  const ordersWithLabJobs = new Set(
    jobs
      .filter((job) => job.status !== "Cancelled")
      .map((job) => job.orderId)
  );

  return orders.filter(
    (order) =>
      order.status === "Pending" &&
      !ordersWithLabJobs.has(order.id)
  );
}, [orders, jobs]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.id === jobForm.orderId),
    [orders, jobForm.orderId]
  );

 const orderItems = useMemo(
  () => selectedOrder?.items ?? [],
  [selectedOrder]
);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesStatus =
        statusFilter === "All" || job.status === statusFilter;

      const customerName = job.order?.customer?.name ?? "";
      const orderNumber = job.order?.orderNumber ?? "";
      const labName = job.laboratory?.name ?? "";

      const matchesSearch =
        !query ||
        job.jobNumber.toLowerCase().includes(query) ||
        customerName.toLowerCase().includes(query) ||
        orderNumber.toLowerCase().includes(query) ||
        labName.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [jobs, search, statusFilter]);

  const stats = useMemo(
    () => ({
      total: jobs.length,
      sent: jobs.filter((job) => job.status === "Sent to Lab").length,
      inProgress: jobs.filter((job) => job.status === "In Progress").length,
      received: jobs.filter((job) => job.status === "Received").length,
    }),
    [jobs]
  );

  const handleCreateJob = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
  !jobForm.orderId ||
  !jobForm.orderItemId ||
  !jobForm.laboratoryId
) {
  alert("Please select an eligible order, received-lens item and laboratory.");
  return;
}

    const charges = Number(jobForm.labCharges);

    if (!Number.isFinite(charges) || charges < 0) {
      alert("Please enter valid laboratory charges.");
      return;
    }

    try {
      setSaving(true);

      await window.laboratoryAPI.createJob({
        id: crypto.randomUUID(),
        orderId: jobForm.orderId,
        orderItemId: jobForm.orderItemId || null,
        laboratoryId: jobForm.laboratoryId,
        expectedReturnDate: jobForm.expectedReturnDate || null,
        labCharges: charges,
        notes: jobForm.notes.trim() || null,
      });

      setShowJobModal(false);
      setJobForm(emptyJobForm);

      await loadData();
    } catch (error) {
      console.error("Failed to create laboratory job:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to create laboratory job."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateLaboratory = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!labForm.name.trim()) {
      alert("Laboratory name is required.");
      return;
    }

    try {
      setSaving(true);

      await window.laboratoryAPI.createLaboratory({
        id: crypto.randomUUID(),
        name: labForm.name.trim(),
        contactPerson: labForm.contactPerson.trim() || null,
        phone: labForm.phone.trim() || null,
        email: labForm.email.trim() || null,
        address: labForm.address.trim() || null,
        notes: labForm.notes.trim() || null,
      });

      setShowLabModal(false);
      setLabForm(emptyLabForm);

      await loadData();
    } catch (error) {
      console.error("Failed to create laboratory:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to add laboratory."
      );
    } finally {
      setSaving(false);
    }
  };

  
const handleStatusChange = async (
  jobId: string,
  status: LaboratoryJobStatus
) => {
  // Find the laboratory job and its linked order before updating.
  const currentJob = jobs.find((job) => job.id === jobId);

  if (!currentJob) return;

  const previousOrder = orders.find(
    (order) => order.id === currentJob.orderId
  );

  try {
    await window.laboratoryAPI.updateJobStatus({
      id: jobId,
      status,
    });

    // Refresh laboratory jobs and orders.
    await loadData();

    // Only check WhatsApp when a laboratory job becomes Completed.
    if (status === "Completed" && previousOrder) {
      const refreshedOrders = await window.orderAPI.getAll();
      setOrders(refreshedOrders);

      const updatedOrder = refreshedOrders.find(
        (order) => order.id === currentJob.orderId
      );

      // Send notification only when the order newly becomes Ready.
      if (
        previousOrder.status !== "Ready" &&
        updatedOrder?.status === "Ready"
      ) {
        const phone = updatedOrder.customer.phone?.trim();

        if (!phone) {
          alert(
            "Order marked Ready, but the customer has no phone number."
          );
          return;
        }

        try {
          const shopProfile = await window.shopProfileAPI.get();
          const shopName = shopProfile?.shopName || "Ganesh Optician";

          const message = `Hello ${updatedOrder.customer.name},

Good news! Your spectacles are ready for collection from ${shopName}.

Order Number: ${updatedOrder.orderNumber}

Please visit our shop to collect your spectacles.

Thank you for choosing ${shopName}!`;

          await window.billingAPI.openWhatsApp({
            phone,
            message,
          });

          alert(
            "Order marked Ready. WhatsApp opened with the collection message. Please review and send it."
          );
        } catch (whatsappError) {
          console.error("Failed to open WhatsApp:", whatsappError);

          alert(
            "Order was marked Ready, but WhatsApp could not be opened. You can contact the customer manually."
          );
        }
      }
    }
  } catch (error) {
    console.error("Failed to update laboratory job status:", error);

    alert(
      error instanceof Error
        ? error.message
        : "Unable to update job status."
    );
  }
};


  const getStatusClass = (status: string) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <section className="laboratory-page">
      <div className="laboratory-heading">
        <div>
          <h1>Laboratory Management</h1>
          <p>Manage laboratory jobs and track their progress.</p>
        </div>

        <div className="laboratory-heading-actions">
          <button
            className="laboratory-secondary-btn"
            onClick={() => setShowLabModal(true)}
          >
            <Building2 size={17} />
            Add Laboratory
          </button>

          <button
            className="laboratory-primary-btn"
            onClick={() => setShowJobModal(true)}
           disabled={activeLaboratories.length === 0 || pendingOrders.length === 0}
          >
            <Plus size={18} />
            New Lab Job
          </button>
        </div>
      </div>

      <div className="laboratory-stats">
        <div className="laboratory-stat-card">
          <div className="laboratory-stat-icon blue">
            <FlaskConical size={21} />
          </div>
          <div>
            <span>Total Jobs</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="laboratory-stat-card">
          <div className="laboratory-stat-icon purple">
            <Send size={21} />
          </div>
          <div>
            <span>Sent to Lab</span>
            <h2>{stats.sent}</h2>
          </div>
        </div>

        <div className="laboratory-stat-card">
          <div className="laboratory-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{stats.inProgress}</h2>
          </div>
        </div>

        <div className="laboratory-stat-card">
          <div className="laboratory-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Received</span>
            <h2>{stats.received}</h2>
          </div>
        </div>
      </div>

      <div className="laboratory-content">
        <div className="laboratory-toolbar">
          <div className="laboratory-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search job, customer, order or lab..."
            />
          </div>

          <div className="laboratory-toolbar-actions">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Statuses</option>
              {JOB_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              className="laboratory-refresh-btn"
              onClick={() => void loadData()}
              title="Refresh"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        <div className="laboratory-table-wrapper">
          <table className="laboratory-table">
            <thead>
              <tr>
                <th>Job Number</th>
                <th>Customer</th>
                <th>Order Number</th>
                <th>Laboratory</th>
                <th>Expected Return</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="laboratory-empty">
                    Loading laboratory jobs...
                  </td>
                </tr>
              ) : filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="laboratory-empty">
                    <FlaskConical size={30} />
                    <strong>No laboratory jobs found</strong>
                    <span>
                      Create a new lab job to start tracking work.
                    </span>
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <strong className="laboratory-job-number">
                        {job.jobNumber}
                      </strong>
                    </td>

                    <td>
                      <strong>{job.order?.customer?.name ?? "—"}</strong>
                    </td>

                    <td>{job.order?.orderNumber ?? "—"}</td>

                    <td>{job.laboratory?.name ?? "—"}</td>

                    <td>{formatDate(job.expectedReturnDate)}</td>

                    <td>
                      <select
                        className={`laboratory-status-select ${getStatusClass(
                          job.status
                        )}`}
                        value={job.status}
                        onChange={(event) =>
                          void handleStatusChange(
                            job.id,
                            event.target.value as LaboratoryJobStatus
                          )
                        }
                      >
                        {JOB_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="laboratory-table-footer">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </div>
      </div>

      {showJobModal && (
        <div className="laboratory-modal-overlay">
          <div className="laboratory-modal">
            <div className="laboratory-modal-header">
              <div>
                <h2>Create Laboratory Job</h2>
                <p>Link a lab job to an existing spectacle order.</p>
              </div>

              <button
                className="laboratory-close-btn"
                onClick={() => setShowJobModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateJob}>
              <div className="laboratory-form-group">
                <label>Spectacle Order *</label>
                <select
                  required
                  value={jobForm.orderId}
                  onChange={(event) =>
                    setJobForm({
                      ...jobForm,
                      orderId: event.target.value,
                      orderItemId: "",
                    })
                  }
                >
                  <option value="">Select an order</option>
                  {pendingOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.orderNumber} — {order.customer?.name ?? "Customer"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="laboratory-form-group">
                <label>Order Item (Optional)</label>
                <select
                  value={jobForm.orderItemId}
                  onChange={(event) =>
                    setJobForm({
                      ...jobForm,
                      orderItemId: event.target.value,
                    })
                  }
                  disabled={!jobForm.orderId}
                >
                  <option value="">Entire order / Not specified</option>
                  {orderItems.map((item, index) => (
                    <option key={item.id} value={item.id}>
                      Order item {index + 1}
                    </option>
                  ))}
                </select>
                <small>
                  Select a specific item if this lab job is for only one item.
                </small>
              </div>

              <div className="laboratory-form-group">
                <label>Laboratory *</label>
                <select
                  required
                  value={jobForm.laboratoryId}
                  onChange={(event) =>
                    setJobForm({
                      ...jobForm,
                      laboratoryId: event.target.value,
                    })
                  }
                >
                  <option value="">Select a laboratory</option>
                  {activeLaboratories.map((lab) => (
                    <option key={lab.id} value={lab.id}>
                      {lab.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="laboratory-form-row">
                <div className="laboratory-form-group">
                  <label>Expected Return Date</label>
                  <input
                    type="date"
                    value={jobForm.expectedReturnDate}
                    onChange={(event) =>
                      setJobForm({
                        ...jobForm,
                        expectedReturnDate: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="laboratory-form-group">
                  <label>Lab Charges (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={jobForm.labCharges}
                    onChange={(event) =>
                      setJobForm({
                        ...jobForm,
                        labCharges: event.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="laboratory-form-group">
                <label>Notes / Specifications</label>
                <textarea
                  rows={3}
                  value={jobForm.notes}
                  onChange={(event) =>
                    setJobForm({
                      ...jobForm,
                      notes: event.target.value,
                    })
                  }
                  placeholder="Enter lens specifications or other instructions..."
                />
              </div>

              <div className="laboratory-modal-actions">
                <button
                  type="button"
                  className="laboratory-cancel-btn"
                  onClick={() => setShowJobModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="laboratory-primary-btn"
                  disabled={saving}
                >
                  {saving ? "Creating..." : "Create Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLabModal && (
        <div className="laboratory-modal-overlay">
          <div className="laboratory-modal">
            <div className="laboratory-modal-header">
              <div>
                <h2>Add Laboratory</h2>
                <p>Save the details of a laboratory partner.</p>
              </div>

              <button
                className="laboratory-close-btn"
                onClick={() => setShowLabModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateLaboratory}>
              <div className="laboratory-form-group">
                <label>Laboratory Name *</label>
                <input
                  required
                  value={labForm.name}
                  onChange={(event) =>
                    setLabForm({ ...labForm, name: event.target.value })
                  }
                  placeholder="Enter laboratory name"
                />
              </div>

              <div className="laboratory-form-group">
                <label>Contact Person</label>
                <input
                  value={labForm.contactPerson}
                  onChange={(event) =>
                    setLabForm({
                      ...labForm,
                      contactPerson: event.target.value,
                    })
                  }
                  placeholder="Contact person's name"
                />
              </div>

              <div className="laboratory-form-row">
                <div className="laboratory-form-group">
                  <label>Phone</label>
                  <input
                    value={labForm.phone}
                    onChange={(event) =>
                      setLabForm({ ...labForm, phone: event.target.value })
                    }
                    placeholder="Phone number"
                  />
                </div>

                <div className="laboratory-form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={labForm.email}
                    onChange={(event) =>
                      setLabForm({ ...labForm, email: event.target.value })
                    }
                    placeholder="Email address"
                  />
                </div>
              </div>

              <div className="laboratory-form-group">
                <label>Address</label>
                <textarea
                  rows={2}
                  value={labForm.address}
                  onChange={(event) =>
                    setLabForm({ ...labForm, address: event.target.value })
                  }
                  placeholder="Laboratory address"
                />
              </div>

              <div className="laboratory-form-group">
                <label>Notes</label>
                <textarea
                  rows={2}
                  value={labForm.notes}
                  onChange={(event) =>
                    setLabForm({ ...labForm, notes: event.target.value })
                  }
                  placeholder="Additional information"
                />
              </div>

              <div className="laboratory-modal-actions">
                <button
                  type="button"
                  className="laboratory-cancel-btn"
                  onClick={() => setShowLabModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="laboratory-primary-btn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Laboratory"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Laboratory;
