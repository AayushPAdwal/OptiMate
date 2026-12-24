
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Package,
  Plus,
  Search,
  RefreshCw,
  Clock,
  CheckCircle2,
  Truck,
  Building2,
  X,
} from "lucide-react";

import "./LensPurchase.css";

type Supplier = Awaited<
  ReturnType<typeof window.lensPurchaseAPI.getAllSuppliers>
>[number];

type Purchase = Awaited<
  ReturnType<typeof window.lensPurchaseAPI.getAllPurchases>
>[number];

type Order = Awaited<ReturnType<typeof window.orderAPI.getAll>>[number];

type Prescription = Awaited<
  ReturnType<typeof window.prescriptionAPI.getByCustomer>
>[number];

type PurchaseStatus = Purchase["status"];

const PURCHASE_STATUSES: PurchaseStatus[] = [
  "Not Ordered",
  "Ordered",
  "Received",
];

type SupplierForm = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  gstin: string;
  notes: string;
};

type PurchaseForm = {
  orderId: string;
  orderItemId: string;
  supplierId: string;
  lensBrand: string;
  lensModel: string;
  lensType: string;
  lensIndex: string;
  lensCoating: string;
  quantity: string;
  unitCost: string;
  expectedArrivalDate: string;
  notes: string;
};

const emptySupplierForm: SupplierForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  gstin: "",
  notes: "",
};

const emptyPurchaseForm: PurchaseForm = {
  orderId: "",
  orderItemId: "",
  supplierId: "",
  lensBrand: "",
  lensModel: "",
  lensType: "",
  lensIndex: "",
  lensCoating: "",
  quantity: "1",
  unitCost: "0",
  expectedArrivalDate: "",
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

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

function formatPower(value: number | null | undefined) {
  if (value === null || value === undefined) return "—";

  return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
}

function LensPurchase() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const [customerPrescriptions, setCustomerPrescriptions] =
  useState<Prescription[]>([]);
  

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const [supplierForm, setSupplierForm] =
    useState<SupplierForm>(emptySupplierForm);

  const [purchaseForm, setPurchaseForm] =
    useState<PurchaseForm>(emptyPurchaseForm);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const [purchaseData, supplierData, orderData] = await Promise.all([
        window.lensPurchaseAPI.getAllPurchases(),
        window.lensPurchaseAPI.getAllSuppliers(),
        window.orderAPI.getAll(),
      ]);

      setPurchases(purchaseData);
      setSuppliers(supplierData);
      setOrders(orderData);
    } catch (error) {
      console.error("Failed to load lens purchase data:", error);
      alert("Unable to load lens purchase data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const activeSuppliers = useMemo(
    () => suppliers.filter((supplier) => supplier.isActive),
    [suppliers]
  );

  const selectedOrder = useMemo(
    () => orders.find((order) => order.id === purchaseForm.orderId),
    [orders, purchaseForm.orderId]
  );

  const selectedOrderItem = useMemo(
    () =>
      selectedOrder?.items.find(
        (item) => item.id === purchaseForm.orderItemId
      ),
    [selectedOrder, purchaseForm.orderItemId]
  );

  const selectedCustomerId = selectedOrder?.customer?.id;

useEffect(() => {
  let cancelled = false;

  const loadCustomerPrescriptions = async () => {
    if (!selectedCustomerId) {
      setCustomerPrescriptions([]);
      return;
    }

    try {
      const records =
        await window.prescriptionAPI.getByCustomer(selectedCustomerId);

      if (!cancelled) {
        setCustomerPrescriptions(records);
      }
    } catch (error) {
      console.error("Failed to load customer prescriptions:", error);

      if (!cancelled) {
        setCustomerPrescriptions([]);
      }
    }
  };

  void loadCustomerPrescriptions();

  return () => {
    cancelled = true;
  };
}, [selectedCustomerId]);

const latestPrescription = useMemo(
  () =>
    [...customerPrescriptions].sort(
      (a, b) =>
        new Date(b.prescriptionDate).getTime() -
        new Date(a.prescriptionDate).getTime()
    )[0] ?? null,
  [customerPrescriptions]
);

  const availableOrderItems = useMemo(() => {
    if (!selectedOrder) return [];

    const alreadyPurchasedItemIds = new Set(
      purchases
        .filter((purchase) => purchase.status !== "Cancelled")
        .map((purchase) => purchase.orderItemId)
    );

    return selectedOrder.items.filter(
      (item) => !alreadyPurchasedItemIds.has(item.id)
    );
  }, [selectedOrder, purchases]);

 const eligibleOrders = useMemo(
  () =>
    orders.filter(
      (order) =>
        order.status === "Pending" &&
        order.items.some(
          (item) =>
            !purchases.some(
              (purchase) =>
                purchase.orderItemId === item.id &&
                purchase.status !== "Cancelled"
            )
        )
    ),
  [orders, purchases]
);

  const filteredPurchases = useMemo(() => {
    const query = search.trim().toLowerCase();

    return purchases.filter((purchase) => {
      const matchesStatus =
        statusFilter === "All" || purchase.status === statusFilter;

      const customerName = purchase.order?.customer?.name ?? "";
      const orderNumber = purchase.order?.orderNumber ?? "";
      const supplierName = purchase.supplier?.name ?? "";

      const matchesSearch =
        !query ||
        purchase.purchaseNumber.toLowerCase().includes(query) ||
        customerName.toLowerCase().includes(query) ||
        orderNumber.toLowerCase().includes(query) ||
        supplierName.toLowerCase().includes(query) ||
        (purchase.lensBrand ?? "").toLowerCase().includes(query) ||
        (purchase.lensModel ?? "").toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [purchases, search, statusFilter]);

  const stats = useMemo(
    () => ({
      total: purchases.filter((purchase) => purchase.status !== "Cancelled")
        .length,
      notOrdered: purchases.filter(
        (purchase) => purchase.status === "Not Ordered"
      ).length,
      ordered: purchases.filter((purchase) => purchase.status === "Ordered")
        .length,
      received: purchases.filter(
        (purchase) => purchase.status === "Received"
      ).length,
    }),
    [purchases]
  );

  const handleCreateSupplier = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!supplierForm.name.trim()) {
      alert("Supplier name is required.");
      return;
    }

    try {
      setSaving(true);

      await window.lensPurchaseAPI.createSupplier({
        id: crypto.randomUUID(),
        name: supplierForm.name.trim(),
        contactPerson: supplierForm.contactPerson.trim() || null,
        phone: supplierForm.phone.trim() || null,
        email: supplierForm.email.trim() || null,
        address: supplierForm.address.trim() || null,
        gstin: supplierForm.gstin.trim() || null,
        notes: supplierForm.notes.trim() || null,
      });

      setShowSupplierModal(false);
      setSupplierForm(emptySupplierForm);

      await loadData();
    } catch (error) {
      console.error("Failed to create supplier:", error);
      alert(
        error instanceof Error ? error.message : "Unable to add supplier."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreatePurchase = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!purchaseForm.orderId || !purchaseForm.orderItemId) {
      alert("Please select a spectacle order and its item.");
      return;
    }

    const quantity = Number(purchaseForm.quantity);
    const unitCost = Number(purchaseForm.unitCost);

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("Please enter a valid quantity.");
      return;
    }

    if (!Number.isFinite(unitCost) || unitCost < 0) {
      alert("Please enter a valid lens cost.");
      return;
    }

    try {
      setSaving(true);

      await window.lensPurchaseAPI.createPurchase({
        id: crypto.randomUUID(),
        orderId: purchaseForm.orderId,
        orderItemId: purchaseForm.orderItemId,
        supplierId: purchaseForm.supplierId || null,
        lensBrand: purchaseForm.lensBrand.trim() || null,
        lensModel: purchaseForm.lensModel.trim() || null,
        lensType: purchaseForm.lensType.trim() || null,
        lensIndex: purchaseForm.lensIndex.trim() || null,
        lensCoating: purchaseForm.lensCoating.trim() || null,
        quantity,
        unitCost,
        expectedArrivalDate: purchaseForm.expectedArrivalDate || null,
        notes: purchaseForm.notes.trim() || null,
      });

      setShowPurchaseModal(false);
      setPurchaseForm(emptyPurchaseForm);

      await loadData();
    } catch (error) {
      console.error("Failed to create lens purchase:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to create lens purchase."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (
    purchaseId: string,
    status: PurchaseStatus
  ) => {
    try {
      await window.lensPurchaseAPI.updatePurchaseStatus({
        id: purchaseId,
        status,
      });

      await loadData();
    } catch (error) {
      console.error("Failed to update lens purchase status:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to update purchase status."
      );
    }
  };

  const getStatusClass = (status: string) =>
    status.toLowerCase().replaceAll(" ", "-");

  const updatePurchaseField = (
    field: keyof PurchaseForm,
    value: string
  ) => {
    setPurchaseForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <section className="lens-purchase-page">
      <div className="lens-purchase-heading">
        <div>
          <h1>Lens Purchase Management</h1>
          <p>
            Manage lens orders from suppliers and track their arrival.
          </p>
        </div>

        <div className="lens-purchase-heading-actions">
          <button
            className="lens-purchase-secondary-btn"
            onClick={() => setShowSupplierModal(true)}
          >
            <Building2 size={17} />
            Add Supplier
          </button>

          <button
            className="lens-purchase-primary-btn"
            onClick={() => setShowPurchaseModal(true)}
            disabled={activeSuppliers.length === 0 || eligibleOrders.length === 0}
          >
            <Plus size={18} />
            New Lens Purchase
          </button>
        </div>
      </div>

      <div className="lens-purchase-stats">
        <div className="lens-purchase-stat-card">
          <div className="lens-purchase-stat-icon blue">
            <Package size={21} />
          </div>
          <div>
            <span>Total Purchases</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="lens-purchase-stat-card">
          <div className="lens-purchase-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Not Ordered</span>
            <h2>{stats.notOrdered}</h2>
          </div>
        </div>

        <div className="lens-purchase-stat-card">
          <div className="lens-purchase-stat-icon purple">
            <Truck size={21} />
          </div>
          <div>
            <span>Ordered</span>
            <h2>{stats.ordered}</h2>
          </div>
        </div>

        <div className="lens-purchase-stat-card">
          <div className="lens-purchase-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Received</span>
            <h2>{stats.received}</h2>
          </div>
        </div>
      </div>

      <div className="lens-purchase-content">
        <div className="lens-purchase-toolbar">
          <div className="lens-purchase-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search purchase, customer, order or supplier..."
            />
          </div>

          <div className="lens-purchase-toolbar-actions">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Statuses</option>
              {PURCHASE_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              className="lens-purchase-refresh-btn"
              onClick={() => void loadData()}
              title="Refresh"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        <div className="lens-purchase-table-wrapper">
          <table className="lens-purchase-table">
            <thead>
              <tr>
                <th>Purchase No.</th>
                <th>Customer</th>
                <th>Order No.</th>
                <th>Lens</th>
                <th>Supplier</th>
                <th>Quantity</th>
                <th>Cost</th>
                <th>Expected Arrival</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="lens-purchase-empty">
                    Loading lens purchases...
                  </td>
                </tr>
              ) : filteredPurchases.length === 0 ? (
                <tr>
                  <td colSpan={9} className="lens-purchase-empty">
                    <Package size={30} />
                    <strong>No lens purchases found</strong>
                    <span>
                      Create a lens purchase from an existing spectacle order.
                    </span>
                  </td>
                </tr>
              ) : (
                filteredPurchases.map((purchase) => (
                  <tr key={purchase.id}>
                    <td>
                      <strong className="lens-purchase-number">
                        {purchase.purchaseNumber}
                      </strong>
                    </td>

                    <td>
                      <strong>
                        {purchase.order?.customer?.name ?? "—"}
                      </strong>
                    </td>

                    <td>{purchase.order?.orderNumber ?? "—"}</td>

                    <td>
                      <strong>
                        {purchase.lensBrand || purchase.orderItem?.lensBrand || "Lens"}
                      </strong>
                      <small className="lens-purchase-subtext">
                        {[
                          purchase.lensModel,
                          purchase.lensType,
                          purchase.lensIndex,
                        ]
                          .filter(Boolean)
                          .join(" • ") || "—"}
                      </small>
                    </td>

                    <td>{purchase.supplier?.name ?? "Not assigned"}</td>

                    <td>{purchase.quantity}</td>

                    <td>{formatCurrency(purchase.totalCost)}</td>

                    <td>{formatDate(purchase.expectedArrivalDate)}</td>

                    <td>
                      <select
                        className={`lens-purchase-status-select ${getStatusClass(
                          purchase.status
                        )}`}
                        value={purchase.status}
                        onChange={(event) =>
                          void handleStatusChange(
                            purchase.id,
                            event.target.value as PurchaseStatus
                          )
                        }
                      >
                        {PURCHASE_STATUSES.map((status) => (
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

        <div className="lens-purchase-table-footer">
          Showing {filteredPurchases.length} of {purchases.length} purchases
        </div>
      </div>

      <div className="lens-purchase-supplier-summary">
        <div>
          <h2>Supplier Directory</h2>
          <p>Active suppliers available for lens purchases.</p>
        </div>

        <div className="lens-purchase-supplier-list">
          {suppliers.length === 0 ? (
            <div className="lens-purchase-no-suppliers">
              No suppliers added yet.
            </div>
          ) : (
            suppliers.map((supplier) => (
              <div className="lens-purchase-supplier-card" key={supplier.id}>
                <div className="lens-purchase-supplier-icon">
                  <Building2 size={19} />
                </div>
                <div className="lens-purchase-supplier-info">
                  <strong>{supplier.name}</strong>
                  <span>
                    {supplier.contactPerson || supplier.phone || "No contact details"}
                  </span>
                </div>
                <span
                  className={`lens-purchase-supplier-status ${
                    supplier.isActive ? "active" : "inactive"
                  }`}
                >
                  {supplier.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {showSupplierModal && (
        <div className="lens-purchase-modal-overlay">
          <div className="lens-purchase-modal">
            <div className="lens-purchase-modal-header">
              <div>
                <h2>Add Lens Supplier</h2>
                <p>Save the details of your lens supplier.</p>
              </div>

              <button
                className="lens-purchase-close-btn"
                onClick={() => setShowSupplierModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateSupplier}>
              <div className="lens-purchase-form-group">
                <label>Supplier Name *</label>
                <input
                  required
                  value={supplierForm.name}
                  onChange={(event) =>
                    setSupplierForm({
                      ...supplierForm,
                      name: event.target.value,
                    })
                  }
                  placeholder="Enter supplier or company name"
                />
              </div>

              <div className="lens-purchase-form-row">
                <div className="lens-purchase-form-group">
                  <label>Contact Person</label>
                  <input
                    value={supplierForm.contactPerson}
                    onChange={(event) =>
                      setSupplierForm({
                        ...supplierForm,
                        contactPerson: event.target.value,
                      })
                    }
                    placeholder="Contact person's name"
                  />
                </div>

                <div className="lens-purchase-form-group">
                  <label>Phone</label>
                  <input
                    value={supplierForm.phone}
                    onChange={(event) =>
                      setSupplierForm({
                        ...supplierForm,
                        phone: event.target.value,
                      })
                    }
                    placeholder="Phone number"
                  />
                </div>
              </div>

              <div className="lens-purchase-form-row">
                <div className="lens-purchase-form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={supplierForm.email}
                    onChange={(event) =>
                      setSupplierForm({
                        ...supplierForm,
                        email: event.target.value,
                      })
                    }
                    placeholder="Email address"
                  />
                </div>

                <div className="lens-purchase-form-group">
                  <label>GSTIN</label>
                  <input
                    value={supplierForm.gstin}
                    onChange={(event) =>
                      setSupplierForm({
                        ...supplierForm,
                        gstin: event.target.value,
                      })
                    }
                    placeholder="GST number"
                  />
                </div>
              </div>

              <div className="lens-purchase-form-group">
                <label>Address</label>
                <textarea
                  rows={2}
                  value={supplierForm.address}
                  onChange={(event) =>
                    setSupplierForm({
                      ...supplierForm,
                      address: event.target.value,
                    })
                  }
                  placeholder="Supplier address"
                />
              </div>

              <div className="lens-purchase-form-group">
                <label>Notes</label>
                <textarea
                  rows={2}
                  value={supplierForm.notes}
                  onChange={(event) =>
                    setSupplierForm({
                      ...supplierForm,
                      notes: event.target.value,
                    })
                  }
                  placeholder="Additional information"
                />
              </div>

              <div className="lens-purchase-modal-actions">
                <button
                  type="button"
                  className="lens-purchase-cancel-btn"
                  onClick={() => setShowSupplierModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="lens-purchase-primary-btn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Supplier"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPurchaseModal && (
        <div className="lens-purchase-modal-overlay">
          <div className="lens-purchase-modal lens-purchase-wide-modal">
            <div className="lens-purchase-modal-header">
              <div>
                <h2>New Lens Purchase</h2>
                <p>
                  Create a supplier purchase linked to a spectacle order item.
                </p>
              </div>

              <button
                className="lens-purchase-close-btn"
                onClick={() => setShowPurchaseModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreatePurchase}>
              <div className="lens-purchase-form-group">
                <label>Spectacle Order *</label>
                <select
                  required
                  value={purchaseForm.orderId}
                  onChange={(event) =>
                    setPurchaseForm({
                      ...emptyPurchaseForm,
                      orderId: event.target.value,
                    })
                  }
                >
                  <option value="">Select an order</option>
                  {eligibleOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.orderNumber} — {order.customer?.name ?? "Customer"}
                    </option>
                  ))}
                </select>
                {eligibleOrders.length === 0 && (
                  <small>
                    No eligible orders. Orders must have an item without an
                    existing active lens purchase.
                  </small>
                )}
              </div>

              <div className="lens-purchase-form-group">
                <label>Order Item *</label>
                <select
                  required
                  value={purchaseForm.orderItemId}
                  onChange={(event) => {
                    const item = selectedOrder?.items.find(
                      (entry) => entry.id === event.target.value
                    );

                    setPurchaseForm((previous) => ({
                      ...previous,
                      orderItemId: event.target.value,
                      lensBrand: item?.lensBrand ?? "",
                      lensModel: "",
                      lensType: item?.lensType ?? "",
                      lensIndex: item?.lensIndex ?? "",
                      lensCoating: item?.lensCoating ?? "",
                    }));
                  }}
                  disabled={!selectedOrder}
                >
                  <option value="">Select an order item</option>
                  {availableOrderItems.map((item, index) => (
                    <option key={item.id} value={item.id}>
                      Item {index + 1} — {item.lensBrand || "Lens"}{" "}
                      {item.lensType ? `(${item.lensType})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {selectedOrderItem && (
                <div className="lens-purchase-order-info">
                  <strong>Selected order item</strong>
                  <span>
                    Frame:{" "}
                    {[
                      selectedOrderItem.frameBrand,
                      selectedOrderItem.frameModel,
                      selectedOrderItem.frameColor,
                      selectedOrderItem.frameSize,
                    ]
                      .filter(Boolean)
                      .join(" / ") || "Not specified"}
                  </span>
                  <span>
                    Lens:{" "}
                    {[
                      selectedOrderItem.lensBrand,
                      selectedOrderItem.lensType,
                      selectedOrderItem.lensIndex,
                      selectedOrderItem.lensCoating,
                    ]
                      .filter(Boolean)
                      .join(" / ") || "Not specified"}
                  </span>
                </div>
              )}

              <div className="lens-purchase-prescription-info">
  <div className="lens-purchase-prescription-header">
    <div>
      <strong>Customer Prescription</strong>
      <small>Latest available prescription</small>
    </div>

    {latestPrescription && (
      <span>
        {latestPrescription.source === "IN_HOUSE"
          ? "In-house"
          : "External"}
      </span>
    )}
  </div>

  {!latestPrescription ? (
    <p>No prescription found for this customer.</p>
  ) : (
    <>
      <div className="lens-purchase-prescription-details">
        <div>
          <small>Prescription Date</small>
          <strong>
            {formatDate(latestPrescription.prescriptionDate)}
          </strong>
        </div>

        <div>
          <small>Doctor / Examiner</small>
          <strong>
            {latestPrescription.doctorName || "Not recorded"}
          </strong>
        </div>

        <div>
          <small>Clinic / Hospital</small>
          <strong>
            {latestPrescription.clinicName || "Not recorded"}
          </strong>
        </div>
      </div>

      <table className="lens-purchase-prescription-table">
        <thead>
          <tr>
            <th>Eye</th>
            <th>SPH</th>
            <th>CYL</th>
            <th>Axis</th>
            <th>ADD</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Right (OD)</td>
            <td>{formatPower(latestPrescription.sphRight)}</td>
            <td>{formatPower(latestPrescription.cylRight)}</td>
            <td>{latestPrescription.axisRight ?? "—"}</td>
            <td>{formatPower(latestPrescription.addRight)}</td>
          </tr>

          <tr>
            <td>Left (OS)</td>
            <td>{formatPower(latestPrescription.sphLeft)}</td>
            <td>{formatPower(latestPrescription.cylLeft)}</td>
            <td>{latestPrescription.axisLeft ?? "—"}</td>
            <td>{formatPower(latestPrescription.addLeft)}</td>
          </tr>
        </tbody>
      </table>

      <div className="lens-purchase-prescription-details">
        <div>
          <small>Distance PD</small>
          <strong>{latestPrescription.pdDistance ?? "—"}</strong>
        </div>

        <div>
          <small>Near PD</small>
          <strong>{latestPrescription.pdNear ?? "—"}</strong>
        </div>
      </div>

      {latestPrescription.notes && (
        <div className="lens-purchase-prescription-notes">
          <small>Notes</small>
          <p>{latestPrescription.notes}</p>
        </div>
      )}
    </>
  )}
</div>

              <div className="lens-purchase-form-group">
                <label>Supplier *</label>
                <select
                  required
                  value={purchaseForm.supplierId}
                  onChange={(event) =>
                    updatePurchaseField("supplierId", event.target.value)
                  }
                >
                  <option value="">Select a supplier</option>
                  {activeSuppliers.map((supplier) => (
                    <option key={supplier.id} value={supplier.id}>
                      {supplier.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lens-purchase-form-section-title">
                Lens Details
              </div>

              <div className="lens-purchase-form-row">
                <div className="lens-purchase-form-group">
                  <label>Lens Brand</label>
                  <input
                    value={purchaseForm.lensBrand}
                    onChange={(event) =>
                      updatePurchaseField("lensBrand", event.target.value)
                    }
                    placeholder="e.g. Essilor"
                  />
                </div>

                <div className="lens-purchase-form-group">
                  <label>Lens Model</label>
                  <input
                    value={purchaseForm.lensModel}
                    onChange={(event) =>
                      updatePurchaseField("lensModel", event.target.value)
                    }
                    placeholder="Model / product name"
                  />
                </div>
              </div>

              <div className="lens-purchase-form-row">
                <div className="lens-purchase-form-group">
                  <label>Lens Type</label>
                  <input
                    value={purchaseForm.lensType}
                    onChange={(event) =>
                      updatePurchaseField("lensType", event.target.value)
                    }
                    placeholder="Single vision, progressive..."
                  />
                </div>

                <div className="lens-purchase-form-group">
                  <label>Index</label>
                  <input
                    value={purchaseForm.lensIndex}
                    onChange={(event) =>
                      updatePurchaseField("lensIndex", event.target.value)
                    }
                    placeholder="1.56, 1.60, 1.67..."
                  />
                </div>
              </div>

              <div className="lens-purchase-form-group">
                <label>Coating</label>
                <input
                  value={purchaseForm.lensCoating}
                  onChange={(event) =>
                    updatePurchaseField("lensCoating", event.target.value)
                  }
                  placeholder="Blue cut, anti-glare, photochromic..."
                />
              </div>

              <div className="lens-purchase-form-row">
                <div className="lens-purchase-form-group">
                  <label>Quantity *</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={purchaseForm.quantity}
                    onChange={(event) =>
                      updatePurchaseField("quantity", event.target.value)
                    }
                  />
                </div>

                <div className="lens-purchase-form-group">
                  <label>Cost per Unit (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={purchaseForm.unitCost}
                    onChange={(event) =>
                      updatePurchaseField("unitCost", event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="lens-purchase-cost-preview">
                <span>Estimated Purchase Total</span>
                <strong>
                  {formatCurrency(
                    Math.max(0, Number(purchaseForm.quantity) || 0) *
                      Math.max(0, Number(purchaseForm.unitCost) || 0)
                  )}
                </strong>
              </div>

              <div className="lens-purchase-form-group">
                <label>Expected Arrival Date</label>
                <input
                  type="date"
                  value={purchaseForm.expectedArrivalDate}
                  onChange={(event) =>
                    updatePurchaseField(
                      "expectedArrivalDate",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="lens-purchase-form-group">
                <label>Notes</label>
                <textarea
                  rows={3}
                  value={purchaseForm.notes}
                  onChange={(event) =>
                    updatePurchaseField("notes", event.target.value)
                  }
                  placeholder="Enter lens specifications or supplier instructions..."
                />
              </div>

              <div className="lens-purchase-modal-actions">
                <button
                  type="button"
                  className="lens-purchase-cancel-btn"
                  onClick={() => setShowPurchaseModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="lens-purchase-primary-btn"
                  disabled={saving}
                >
                  {saving ? "Creating..." : "Create Purchase"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default LensPurchase;
