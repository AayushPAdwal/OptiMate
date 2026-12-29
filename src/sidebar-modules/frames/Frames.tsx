
import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  Frame,
  FrameVariant,
  FrameSupplier,
  FramePurchase,
  FrameStockMovement,
  FrameSalesHistory,
} from "../../electron";

import "./Frames.css";

type Tab =
  | "overview"
  | "frames"
  | "suppliers"
  | "purchases"
  | "stock"
  | "sales";

type FrameType = "SD" | "TP" | "SUPRA";

type FrameForm = {
  brand: string;
  frameType: FrameType;
};

type VariantForm = {
  frameId: string;
  model: string;
  color: string;
  size: string;
  purchasePrice: string;
  sellingPrice: string;
  reorderLevel: string;
};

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
  frameId: string;
  frameVariantId: string;
  supplierId: string;
  purchaseDate: string;
  invoiceNumber: string;
  quantity: string;
  unitCost: string;
  notes: string;
};

const emptyFrame: FrameForm = {
  brand: "",
  frameType: "SD",
};

const emptyVariant: VariantForm = {
  frameId: "",
  model: "",
  color: "",
  size: "",
  purchasePrice: "",
  sellingPrice: "",
  reorderLevel: "2",
};

const emptySupplier: SupplierForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  gstin: "",
  notes: "",
};

const emptyPurchase: PurchaseForm = {
  frameId: "",
  frameVariantId: "",
  supplierId: "",
  purchaseDate: new Date().toISOString().slice(0, 10),
  invoiceNumber: "",
  quantity: "1",
  unitCost: "",
  notes: "",
};

function money(value: number | undefined) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export default function Frames() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [frames, setFrames] = useState<Frame[]>([]);
  const [suppliers, setSuppliers] = useState<FrameSupplier[]>([]);
  const [purchases, setPurchases] = useState<FramePurchase[]>([]);
  const [stockHistory, setStockHistory] = useState<FrameStockMovement[]>([]);
  const [salesHistory, setSalesHistory] = useState<FrameSalesHistory[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [frameTypeFilter, setFrameTypeFilter] = useState("ALL");

  const [showFrameModal, setShowFrameModal] = useState(false);
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const [frameForm, setFrameForm] = useState<FrameForm>(emptyFrame);
  const [variantForm, setVariantForm] = useState<VariantForm>(emptyVariant);
  const [supplierForm, setSupplierForm] =
    useState<SupplierForm>(emptySupplier);
  const [purchaseForm, setPurchaseForm] =
    useState<PurchaseForm>(emptyPurchase);

  const [editingFrameId, setEditingFrameId] = useState<string | null>(null);
  const [editingVariantId, setEditingVariantId] = useState<string | null>(null);

  const loadFrames = useCallback(async (): Promise<Frame[]> => {
  const result = await window.frameAPI.getAll();
  const loadedFrames = result || [];
  setFrames(loadedFrames);
  return loadedFrames;
}, []);

  const loadSuppliers = useCallback(async () => {
    const result = await window.frameAPI.getSuppliers();
    setSuppliers(result || []);
  }, []);

  const loadPurchases = useCallback(async () => {
    const result = await window.frameAPI.getPurchases();
    setPurchases(result || []);
  }, []);

  const loadStockHistory = useCallback(async (frameList: Frame[]) => {
  const results = await Promise.all(
    frameList.flatMap((frame) =>
      (frame.variants || []).map((variant) =>
        window.frameAPI.getStockHistory(variant.id)
      )
    )
  );

  const movements = results.flat();

  movements.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

  setStockHistory(movements);
}, []);

  const loadSalesHistory = useCallback(async () => {
    const result = await window.frameAPI.getSalesHistory();
    setSalesHistory(result || []);
  }, []);

 const loadAll = useCallback(async () => {
  setLoading(true);
  setError("");

  try {
    const loadedFrames = await loadFrames();

    await Promise.all([
      loadSuppliers(),
      loadPurchases(),
      loadStockHistory(loadedFrames),
      loadSalesHistory(),
    ]);
  } catch (err) {
    setError(errorMessage(err));
  } finally {
    setLoading(false);
  }
}, [
  loadFrames,
  loadSuppliers,
  loadPurchases,
  loadStockHistory,
  loadSalesHistory,
]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const variants = useMemo(
    () => frames.flatMap((frame) => frame.variants || []),
    [frames]
  );

  const filteredFrames = useMemo(() => {
    const term = search.trim().toLowerCase();

    return frames.filter((frame) => {
      const matchesType =
        frameTypeFilter === "ALL" || frame.frameType === frameTypeFilter;

      const matchesSearch =
  !term ||
  `${frame.brand} ${frame.frameType}`.toLowerCase().includes(term) ||
  (frame.variants || []).some((variant) =>
    `${variant.model} ${variant.color} ${variant.size}`.toLowerCase().includes(term)
  );

      return matchesType && matchesSearch;
    });
  }, [frames, search, frameTypeFilter]);

  const totals = useMemo(() => {
    const physical = variants.reduce(
      (sum, variant) => sum + Number(variant.physicalQuantity || 0),
      0
    );
    const reserved = variants.reduce(
      (sum, variant) => sum + Number(variant.reservedQuantity || 0),
      0
    );

    return {
      frames: frames.length,
      variants: variants.length,
      physical,
      reserved,
      available: physical - reserved,
      lowStock: variants.filter(
        (variant) =>
          Number(variant.availableQuantity) <= Number(variant.reorderLevel)
      ).length,
    };
  }, [frames, variants]);

  const notifySuccess = (message: string) => {
    setError("");
    setSuccess(message);
    window.setTimeout(() => setSuccess(""), 3000);
  };

  const submitFrame = async (event: React.FormEvent) => {
  event.preventDefault();
  setSaving(true);
  setError("");

  try {
    const payload = {
      brand: frameForm.brand.trim(),
      frameType: frameForm.frameType,
    };

    if (editingFrameId) {
      await window.frameAPI.update({
        id: editingFrameId,
        ...payload,
      });
      notifySuccess("Frame updated successfully.");
    } else {
      await window.frameAPI.create({
        id: crypto.randomUUID(),
        ...payload,
      });
      notifySuccess("Frame added successfully.");
    }

    setShowFrameModal(false);
    setFrameForm(emptyFrame);
    setEditingFrameId(null);
    await loadFrames();
  } catch (err) {
    setError(errorMessage(err));
  } finally {
    setSaving(false);
  }
};

  const editFrame = (frame: Frame) => {
  setEditingFrameId(frame.id);
  setFrameForm({
    brand: frame.brand,
    frameType: frame.frameType || "SD",
  });
  setShowFrameModal(true);
};

  const submitVariant = async (event: React.FormEvent) => {
  event.preventDefault();
  setSaving(true);
  setError("");

  try {
    const payload = {
      model: variantForm.model.trim(),
      color: variantForm.color.trim(),
      size: variantForm.size.trim(),
      purchasePrice: Number(variantForm.purchasePrice),
      sellingPrice: Number(variantForm.sellingPrice),
      reorderLevel: Number(variantForm.reorderLevel),
    };

    if (editingVariantId) {
      await window.frameAPI.updateVariant({
        id: editingVariantId,
        ...payload,
      });
      notifySuccess("Frame variant updated successfully.");
    } else {
      await window.frameAPI.createVariant({
        id: crypto.randomUUID(),
        frameId: variantForm.frameId,
        ...payload,
      });
      notifySuccess("Frame variant added successfully.");
    }

    setShowVariantModal(false);
    setVariantForm(emptyVariant);
    setEditingVariantId(null);
    await loadFrames();
  } catch (err) {
    setError(errorMessage(err));
  } finally {
    setSaving(false);
  }
};

const editVariant = (frame: Frame, variant: FrameVariant) => {
  setEditingVariantId(variant.id);

  setVariantForm({
    frameId: frame.id,
    model: variant.model,
    color: variant.color,
    size: variant.size,
    purchasePrice: String(variant.purchasePrice),
    sellingPrice: String(variant.sellingPrice),
    reorderLevel: String(variant.reorderLevel),
  });

  setShowVariantModal(true);
};
  const submitSupplier = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      await window.frameAPI.createSupplier({
        id: crypto.randomUUID(),
        ...supplierForm,
      });

      setShowSupplierModal(false);
      setSupplierForm(emptySupplier);
      await loadSuppliers();
      notifySuccess("Supplier added successfully.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const submitPurchase = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const quantity = Number(purchaseForm.quantity);
      const unitCost = Number(purchaseForm.unitCost);

      await window.frameAPI.createPurchase({
        id: crypto.randomUUID(),
        purchaseNumber: `FP-${Date.now()}`,
        frameId: purchaseForm.frameId,
        frameVariantId: purchaseForm.frameVariantId,
        supplierId: purchaseForm.supplierId,
        purchaseDate: new Date(`${purchaseForm.purchaseDate}T12:00:00`),
        invoiceNumber: purchaseForm.invoiceNumber.trim() || undefined,
        quantity,
        unitCost,
        notes: purchaseForm.notes.trim() || undefined,
      });

      setShowPurchaseModal(false);
      setPurchaseForm(emptyPurchase);
      const updatedFrames = await loadFrames();

await Promise.all([
  loadPurchases(),
  loadStockHistory(updatedFrames),
]);
      notifySuccess("Purchase recorded and stock updated.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const openPurchaseForFrame = (frame: Frame) => {
    setPurchaseForm({
      ...emptyPurchase,
      frameId: frame.id,
      frameVariantId: frame.variants?.[0]?.id || "",
    });
    setShowPurchaseModal(true);
  };

  const selectedPurchaseFrame = frames.find(
    (frame) => frame.id === purchaseForm.frameId
  );

  const selectedPurchaseVariants = selectedPurchaseFrame?.variants || [];

  const selectedVariant = variants.find(
    (variant) => variant.id === purchaseForm.frameVariantId
  );

  const renderEmpty = (message: string) => (
    <div className="frames-empty">
      <div className="frames-empty-icon">◇</div>
      <h3>{message}</h3>
      <p>Records will appear here when you add them.</p>
    </div>
  );

  return (
    <div className="frames-page">
      <div className="frames-heading">
        <div>
          <span className="frames-eyebrow">INVENTORY MANAGEMENT</span>
          <h1>Frames Inventory</h1>
          <p>Manage frames, suppliers, purchases and sales in one place.</p>
        </div>

        <div className="frames-heading-actions">
          <button className="frames-btn frames-btn-secondary" onClick={() => void loadAll()}>
            ↻ Refresh
          </button>
          <button
            className="frames-btn frames-btn-primary"
            onClick={() => {
              setFrameForm(emptyFrame);
              setEditingFrameId(null);
              setShowFrameModal(true);
            }}
          >
            + Add Frame
          </button>
        </div>
      </div>

      {error && <div className="frames-alert frames-alert-error">{error}</div>}
      {success && <div className="frames-alert frames-alert-success">{success}</div>}

      <div className="frames-tabs">
        {(
          [
            ["overview", "Overview"],
            ["frames", "All Frames"],
            ["suppliers", "Suppliers"],
            ["purchases", "Purchases"],
            ["stock", "Stock History"],
            ["sales", "Sales History"],
          ] as [Tab, string][]
        ).map(([tab, label]) => (
          <button
            key={tab}
            className={`frames-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="frames-loading">Loading frame inventory...</div>
      ) : (
        <>
          {activeTab === "overview" && (
            <>
              <div className="frames-stats">
                <Stat label="Total Frames" value={totals.frames} icon="▤" />
                <Stat label="Frame Variants" value={totals.variants} icon="◇" />
                <Stat label="Physical Stock" value={totals.physical} icon="▣" />
                <Stat label="Reserved Stock" value={totals.reserved} icon="◷" />
                <Stat label="Available Stock" value={totals.available} icon="✓" />
                <Stat label="Low Stock Variants" value={totals.lowStock} icon="!" warning />
              </div>

              <div className="frames-panel">
                <div className="frames-panel-heading">
                  <div>
                    <h2>Recently Added Frames</h2>
                    <p>Your frame catalogue</p>
                  </div>
                  <button className="frames-text-btn" onClick={() => setActiveTab("frames")}>
                    View all →
                  </button>
                </div>

                {frames.length === 0 ? (
                  renderEmpty("No frames added yet")
                ) : (
                  <FrameTable
                    frames={frames.slice(0, 5)}
                    onEdit={editFrame}
                    onEditVariant={editVariant}
                    onAddVariant={(frame) => {
                      setVariantForm({ ...emptyVariant, frameId: frame.id });
                      setShowVariantModal(true);
                    }}
                    onPurchase={openPurchaseForFrame}
                  />
                )}
              </div>
            </>
          )}

          {activeTab === "frames" && (
            <div className="frames-panel">
              <div className="frames-panel-heading">
                <div>
                  <h2>All Frames</h2>
                  <p>Manage frame models and their variants.</p>
                </div>
                <button
                  className="frames-btn frames-btn-primary"
                  onClick={() => {
                    setFrameForm(emptyFrame);
                    setEditingFrameId(null);
                    setShowFrameModal(true);
                  }}
                >
                  + Add Frame
                </button>
              </div>

              <div className="frames-toolbar">
                <input
                  placeholder="Search brand, model, colour or size..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                <select
                  value={frameTypeFilter}
                  onChange={(event) => setFrameTypeFilter(event.target.value)}
                >
                  <option value="ALL">All Types</option>
                  <option value="SD">SD</option>
                  <option value="TP">TP</option>
                  <option value="SUPRA">Supra</option>
                </select>
              </div>

              {filteredFrames.length === 0 ? (
                renderEmpty("No matching frames found")
              ) : (
                <FrameTable
                  frames={filteredFrames}
                  onEdit={editFrame}
                  onEditVariant={editVariant}
                  onAddVariant={(frame) => {
                    setVariantForm({ ...emptyVariant, frameId: frame.id });
                    setShowVariantModal(true);
                    setEditingVariantId(null);
                  }}
                  onPurchase={openPurchaseForFrame}
                />
              )}
            </div>
          )}

          {activeTab === "suppliers" && (
            <div className="frames-panel">
              <div className="frames-panel-heading">
                <div>
                  <h2>Suppliers</h2>
                  <p>Manage suppliers who provide your frames.</p>
                </div>
                <button
                  className="frames-btn frames-btn-primary"
                  onClick={() => setShowSupplierModal(true)}
                >
                  + Add Supplier
                </button>
              </div>

              {suppliers.length === 0 ? (
                renderEmpty("No suppliers added yet")
              ) : (
                <div className="frames-supplier-grid">
                  {suppliers.map((supplier) => (
                    <div className="frames-supplier-card" key={supplier.id}>
                      <div className="frames-supplier-icon">♙</div>
                      <div className="frames-supplier-title">
                        <h3>{supplier.name}</h3>
                        <span className={supplier.isActive ? "status-active" : "status-inactive"}>
                          {supplier.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p>{supplier.contactPerson || "No contact person"}</p>
                      <p>{supplier.phone || "No phone number"}</p>
                      <p>{supplier.email || "No email address"}</p>
                      <p>{supplier.address || "No address"}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "purchases" && (
            <div className="frames-panel">
              <div className="frames-panel-heading">
                <div>
                  <h2>Frame Purchases</h2>
                  <p>Purchase history and supplier-wise stock entries.</p>
                </div>
                <button
                  className="frames-btn frames-btn-primary"
                  onClick={() => setShowPurchaseModal(true)}
                >
                  + Record Purchase
                </button>
              </div>

              {purchases.length === 0 ? (
                renderEmpty("No frame purchases recorded")
              ) : (
                <div className="frames-table-wrap">
                  <table className="frames-table">
                    <thead>
                      <tr>
                        <th>Purchase No.</th>
                        <th>Date</th>
                        <th>Frame</th>
                        <th>Variant</th>
                        <th>Supplier</th>
                        <th>Quantity</th>
                        <th>Unit Cost</th>
                        <th>Total</th>
                        <th>Invoice</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchases.map((purchase) => (
                        <tr key={purchase.id}>
                          <td className="frames-code">{purchase.purchaseNumber}</td>
                          <td>{new Date(purchase.purchaseDate).toLocaleDateString("en-IN")}</td>
                          <td>{purchase.frame?.brand}</td>
<td>
  {purchase.frameVariant?.model} - {purchase.frameVariant?.color} / {purchase.frameVariant?.size}
</td>
                          <td>{purchase.supplier?.name}</td>
                          <td>{purchase.quantity}</td>
                          <td>{money(purchase.unitCost)}</td>
                          <td className="frames-amount">{money(purchase.totalCost)}</td>
                          <td>{purchase.invoiceNumber || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "stock" && (
            <div className="frames-panel">
              <div className="frames-panel-heading">
                <div>
                  <h2>Stock History</h2>
                  <p>Track every recorded stock movement.</p>
                </div>
              </div>

              {stockHistory.length === 0 ? (
                renderEmpty("No stock movements found")
              ) : (
                <div className="frames-table-wrap">
                  <table className="frames-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Frame</th>
                        <th>Variant</th>
                        <th>Movement</th>
                        <th>Quantity</th>
                        <th>Note</th>
                        <th>Reference</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stockHistory.map((movement) => {
  const movementFrame = frames.find((frame) =>
    frame.variants?.some(
      (variant) => variant.id === movement.frameVariantId
    )
  );

  const movementVariant = movementFrame?.variants?.find(
    (variant) => variant.id === movement.frameVariantId
  );

  return (
                        <tr key={movement.id}>
                          <td>{new Date(movement.createdAt).toLocaleString("en-IN")}</td>
                          <td>{movementFrame?.brand}</td>
<td>
  {movementVariant?.model} - {movementVariant?.color} / {movementVariant?.size}
</td>
                          <td><span className="frames-type-badge">{movement.movementType}</span></td>
                          <td>{movement.quantity > 0 ? `+${movement.quantity}` : movement.quantity}</td>
                          <td>{movement.note || "—"}</td>
                          <td className="frames-code">{movement.referenceId || "—"}</td>
                        </tr>
                       );
})}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "sales" && (
            <div className="frames-panel">
              <div className="frames-panel-heading">
                <div>
                  <h2>Frame Sales History</h2>
                  <p>Customer and order details for sold frames.</p>
                </div>
              </div>

              {salesHistory.length === 0 ? (
                renderEmpty("No frame sales found")
              ) : (
                <div className="frames-table-wrap">
                  <table className="frames-table">
                    <thead>
                      <tr>
                        <th>Order No.</th>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Frame</th>
                        <th>Variant</th>
                        <th>Quantity</th>
                        <th>Selling Price</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesHistory.map((sale) => (
                        <tr key={sale.id}>
                          <td className="frames-code">{sale.orderNumber}</td>
                          <td>{new Date(sale.orderDate).toLocaleDateString("en-IN")}</td>
                          <td>{sale.customerName}</td>
                          <td>{sale.customerPhone}</td>
                          <td>{sale.frameBrand} {sale.frameModel}</td>
                          <td>{sale.frameColor} / {sale.frameSize}</td>
                          <td>{sale.quantity}</td>
                          <td>{money(sale.sellingPrice)}</td>
                          <td className="frames-amount">{money(sale.totalPrice)}</td>
                          <td><span className="frames-type-badge">{sale.orderStatus}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {showFrameModal && (
        <Modal
          title={editingFrameId ? "Edit Frame" : "Add New Frame"}
          onClose={() => setShowFrameModal(false)}
        >
          <form onSubmit={submitFrame} className="frames-form">
            <Field label="Brand">
              <input required value={frameForm.brand} onChange={(e) => setFrameForm({ ...frameForm, brand: e.target.value })} placeholder="e.g. Titan" />
            </Field>
            <Field label="Frame Type">
              <select value={frameForm.frameType} onChange={(e) => setFrameForm({ ...frameForm, frameType: e.target.value as FrameType })}>
                <option value="SD">SD</option>
                <option value="RIMLESS">Rimless</option>
                <option value="SUPRA">Supra</option>
              </select>
            </Field>
            <div className="frames-form-actions">
              <button type="button" className="frames-btn frames-btn-secondary" onClick={() => setShowFrameModal(false)}>Cancel</button>
              <button type="submit" className="frames-btn frames-btn-primary" disabled={saving}>{saving ? "Saving..." : "Save Frame"}</button>
            </div>
          </form>
        </Modal>
      )}

      {showVariantModal && (
  <Modal
    title={editingVariantId ? "Edit Frame Variant" : "Add Frame Variant"}
    onClose={() => {
      setShowVariantModal(false);
      setEditingVariantId(null);
      setVariantForm(emptyVariant);
    }}
  >
    <form onSubmit={submitVariant} className="frames-form">
      <Field label="Frame">
        <select
          required
          disabled={!!editingVariantId}
          value={variantForm.frameId}
          onChange={(e) =>
            setVariantForm({ ...variantForm, frameId: e.target.value })
          }
        >
          <option value="">Select frame</option>
          {frames.map((frame) => (
  <option key={frame.id} value={frame.id}>
    {frame.brand} - {frame.frameType}
  </option>
))}
        </select>
      </Field>

      <Field label="Model Number">
        <input
          required
          value={variantForm.model}
          onChange={(e) =>
            setVariantForm({ ...variantForm, model: e.target.value })
          }
          placeholder="e.g. T100"
        />
      </Field>

      <div className="frames-form-row">
        <Field label="Colour">
          <input
            required
            value={variantForm.color}
            onChange={(e) =>
              setVariantForm({ ...variantForm, color: e.target.value })
            }
            placeholder="Black"
          />
        </Field>

        <Field label="Size">
          <input
            required
            value={variantForm.size}
            onChange={(e) =>
              setVariantForm({ ...variantForm, size: e.target.value })
            }
            placeholder="52"
          />
        </Field>
      </div>

      <div className="frames-form-row">
        <Field label="Purchase Price (₹)">
          <input
            required
            min="0"
            type="number"
            step="0.01"
            value={variantForm.purchasePrice}
            onChange={(e) =>
              setVariantForm({
                ...variantForm,
                purchasePrice: e.target.value,
              })
            }
          />
        </Field>

        <Field label="Selling Price (₹)">
          <input
            required
            min="0"
            type="number"
            step="0.01"
            value={variantForm.sellingPrice}
            onChange={(e) =>
              setVariantForm({
                ...variantForm,
                sellingPrice: e.target.value,
              })
            }
          />
        </Field>
      </div>

      <Field label="Low Stock Alert Level">
        <input
          required
          min="0"
          type="number"
          value={variantForm.reorderLevel}
          onChange={(e) =>
            setVariantForm({
              ...variantForm,
              reorderLevel: e.target.value,
            })
          }
        />
      </Field>

      {!editingVariantId && (
        <p className="frames-form-hint">
          Opening stock can be added later using the stock management workflow.
        </p>
      )}

      <div className="frames-form-actions">
        <button
          type="button"
          className="frames-btn frames-btn-secondary"
          onClick={() => {
            setShowVariantModal(false);
            setEditingVariantId(null);
            setVariantForm(emptyVariant);
          }}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="frames-btn frames-btn-primary"
          disabled={saving}
        >
          {saving
            ? "Saving..."
            : editingVariantId
              ? "Update Variant"
              : "Save Variant"}
        </button>
      </div>
    </form>
  </Modal>
)}

      {showSupplierModal && (
        <Modal title="Add Supplier" onClose={() => setShowSupplierModal(false)}>
          <form onSubmit={submitSupplier} className="frames-form">
            <Field label="Supplier Name">
              <input required value={supplierForm.name} onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })} placeholder="Supplier / company name" />
            </Field>
            <div className="frames-form-row">
              <Field label="Contact Person">
                <input value={supplierForm.contactPerson} onChange={(e) => setSupplierForm({ ...supplierForm, contactPerson: e.target.value })} />
              </Field>
              <Field label="Phone">
                <input value={supplierForm.phone} onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })} />
              </Field>
            </div>
            <Field label="Email">
              <input type="email" value={supplierForm.email} onChange={(e) => setSupplierForm({ ...supplierForm, email: e.target.value })} />
            </Field>
            <Field label="Address">
              <textarea rows={2} value={supplierForm.address} onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })} />
            </Field>
            <Field label="GSTIN">
              <input value={supplierForm.gstin} onChange={(e) => setSupplierForm({ ...supplierForm, gstin: e.target.value })} />
            </Field>
            <Field label="Notes">
              <textarea rows={2} value={supplierForm.notes} onChange={(e) => setSupplierForm({ ...supplierForm, notes: e.target.value })} />
            </Field>
            <div className="frames-form-actions">
              <button type="button" className="frames-btn frames-btn-secondary" onClick={() => setShowSupplierModal(false)}>Cancel</button>
              <button type="submit" className="frames-btn frames-btn-primary" disabled={saving}>{saving ? "Saving..." : "Save Supplier"}</button>
            </div>
          </form>
        </Modal>
      )}

      {showPurchaseModal && (
        <Modal title="Record Frame Purchase" onClose={() => setShowPurchaseModal(false)}>
          <form onSubmit={submitPurchase} className="frames-form">
            <Field label="Frame">
              <select required value={purchaseForm.frameId} onChange={(e) => {
                const nextFrame = frames.find((frame) => frame.id === e.target.value);
                setPurchaseForm({ ...purchaseForm, frameId: e.target.value, frameVariantId: nextFrame?.variants?.[0]?.id || "" });
              }}>
                <option value="">Select frame</option>
                {frames.map((frame) => (
  <option key={frame.id} value={frame.id}>
    {frame.brand} - {frame.frameType}
  </option>
))}
              </select>
            </Field>
            <Field label="Colour / Size Variant">
              <select required value={purchaseForm.frameVariantId} onChange={(e) => setPurchaseForm({ ...purchaseForm, frameVariantId: e.target.value })}>
                <option value="">Select variant</option>
                {selectedPurchaseVariants.map((variant) => (
  <option key={variant.id} value={variant.id}>
    {variant.model} - {variant.color} / {variant.size}
  </option>
))}
              </select>
            </Field>
            <Field label="Supplier">
              <select required value={purchaseForm.supplierId} onChange={(e) => setPurchaseForm({ ...purchaseForm, supplierId: e.target.value })}>
                <option value="">Select supplier</option>
                {suppliers.filter((supplier) => supplier.isActive).map((supplier) => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}
              </select>
              {suppliers.length === 0 && <small>Add a supplier before recording a purchase.</small>}
            </Field>
            <div className="frames-form-row">
              <Field label="Purchase Date">
                <input required type="date" value={purchaseForm.purchaseDate} onChange={(e) => setPurchaseForm({ ...purchaseForm, purchaseDate: e.target.value })} />
              </Field>
              <Field label="Invoice Number">
                <input value={purchaseForm.invoiceNumber} onChange={(e) => setPurchaseForm({ ...purchaseForm, invoiceNumber: e.target.value })} />
              </Field>
            </div>
            <div className="frames-form-row">
              <Field label="Quantity">
                <input required min="1" type="number" value={purchaseForm.quantity} onChange={(e) => setPurchaseForm({ ...purchaseForm, quantity: e.target.value })} />
              </Field>
              <Field label="Unit Cost (₹)">
                <input required min="0" type="number" step="0.01" value={purchaseForm.unitCost} onChange={(e) => setPurchaseForm({ ...purchaseForm, unitCost: e.target.value })} />
              </Field>
            </div>
            <div className="frames-purchase-total">
              <span>Purchase Total</span>
              <strong>{money(Number(purchaseForm.quantity || 0) * Number(purchaseForm.unitCost || 0))}</strong>
            </div>
            {selectedVariant && (
              <p className="frames-form-hint">
                Current physical stock: {selectedVariant.physicalQuantity} · Reserved: {selectedVariant.reservedQuantity} · Available: {selectedVariant.availableQuantity}
              </p>
            )}
            <Field label="Notes">
              <textarea rows={2} value={purchaseForm.notes} onChange={(e) => setPurchaseForm({ ...purchaseForm, notes: e.target.value })} />
            </Field>
            <div className="frames-form-actions">
              <button type="button" className="frames-btn frames-btn-secondary" onClick={() => setShowPurchaseModal(false)}>Cancel</button>
              <button type="submit" className="frames-btn frames-btn-primary" disabled={saving || suppliers.filter((supplier) => supplier.isActive).length === 0}>{saving ? "Saving..." : "Save Purchase"}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  icon,
  warning = false,
}: {
  label: string;
  value: number;
  icon: string;
  warning?: boolean;
}) {
  return (
    <div className={`frames-stat ${warning ? "frames-stat-warning" : ""}`}>
      <div className="frames-stat-top">
        <span>{label}</span>
        <span className="frames-stat-icon">{icon}</span>
      </div>
      <strong>{value.toLocaleString("en-IN")}</strong>
    </div>
  );
}

function FrameTable({
  frames,
  onEdit,
  onEditVariant,
  onAddVariant,
  onPurchase,
}: {
  frames: Frame[];
  onEdit: (frame: Frame) => void;
  onEditVariant: (frame: Frame, variant: FrameVariant) => void;
  onAddVariant: (frame: Frame) => void;
  onPurchase: (frame: Frame) => void;
}) {
  return (
    <div className="frames-table-wrap">
      <table className="frames-table">
        <thead>
          <tr>
            <th>Frame</th>
            <th>Type</th>
            <th>Model Number</th>
            <th>Colour / Size</th>
            <th>Purchase Price</th>
            <th>Selling Price</th>
            <th>Physical</th>
            <th>Reserved</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {frames.map((frame) => (
            (frame.variants || []).length === 0 ? (
              <tr key={frame.id}>
                <td><strong>{frame.brand}</strong></td>
                <td>
                  <span className="frames-type-badge">{frame.frameType}</span>
                </td>
                <td colSpan={7}>No variants added</td>
                <td>
                  <div className="frames-row-actions">
                    <button onClick={() => onEdit(frame)}>Edit Frame</button>
                    <button onClick={() => onAddVariant(frame)}>+ Variant</button>
                  </div>
                </td>
              </tr>
            ) : (
              frame.variants!.map((variant, index) => (
                <tr key={variant.id}>
                  <td>
                    {index === 0 && <strong>{frame.brand}</strong>}
                  </td>

                  <td>
                    {index === 0 && (
                      <span className="frames-type-badge">
                        {frame.frameType}
                      </span>
                    )}
                  </td>

                  <td><strong>{variant.model}</strong></td>
                  <td>{variant.color} / {variant.size}</td>
                  <td>{money(variant.purchasePrice)}</td>
                  <td>{money(variant.sellingPrice)}</td>
                  <td>{variant.physicalQuantity}</td>
                  <td>{variant.reservedQuantity}</td>
                  <td><strong>{variant.availableQuantity}</strong></td>

                  <td>
                    <div className="frames-row-actions">
                      <button onClick={() => onEditVariant(frame, variant)}>
                        Edit Variant
                      </button>

                      {index === 0 && (
                        <>
                          <button onClick={() => onEdit(frame)}>
                            Edit Frame
                          </button>
                          <button onClick={() => onAddVariant(frame)}>
                            + Variant
                          </button>
                          <button onClick={() => onPurchase(frame)}>
                            Purchase
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="frames-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="frames-modal-backdrop" onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="frames-modal">
        <div className="frames-modal-header">
          <h2>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
