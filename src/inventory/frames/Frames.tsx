
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Glasses,
  Package,
  AlertTriangle,
  Layers,
  RefreshCw,
  History,
  X,
  ArrowDownToLine,
  ArrowUpDown,
} from "lucide-react";

import { frameService } from "./frame.service";
import type {
  Frame,
  FrameVariant,
  FrameStockMovement,
} from "./frame.types";

import "./Frames.css";

type ModalType =
  | "frame"
  | "variant"
  | "opening"
  | "adjustment"
  | "history"
  | null;

function Frames() {
  const [frames, setFrames] = useState<Frame[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modal, setModal] = useState<ModalType>(null);
  const [selectedFrame, setSelectedFrame] = useState<Frame | null>(null);
  const [selectedVariant, setSelectedVariant] =
    useState<FrameVariant | null>(null);

  const [history, setHistory] = useState<FrameStockMovement[]>([]);

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [reorderLevel, setReorderLevel] = useState("2");
  const [quantity, setQuantity] = useState("");
  const [stockNote, setStockNote] = useState("");

  async function loadFrames() {
    try {
      setError("");
      setLoading(true);
      const result = await frameService.getAll();
      setFrames(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load frames."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadFrames();
  }, []);

  const filteredFrames = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return frames;

    return frames.filter((frame) => {
      return (
        frame.brand.toLowerCase().includes(term) ||
        frame.model.toLowerCase().includes(term) ||
        (frame.variants ?? []).some((variant) =>
          variant.color.toLowerCase().includes(term)
        )
      );
    });
  }, [frames, search]);

  const allVariants = frames.flatMap(
  (frame) => frame.variants ?? []
);

const totalModels = frames.length;
const totalVariants = allVariants.length;

const totalAvailable = allVariants.reduce(
  (sum, variant) => sum + variant.availableQuantity,
  0
);

const lowStock = allVariants.filter(
  (variant) => variant.availableQuantity <= variant.reorderLevel
).length;
  function resetForm() {
    setBrand("");
    setModel("");
    setColor("");
    setSize("");
    setPurchasePrice("");
    setSellingPrice("");
    setReorderLevel("2");
    setQuantity("");
    setStockNote("");
    setSelectedFrame(null);
    setSelectedVariant(null);
  }

  function closeModal() {
    setModal(null);
    resetForm();
  }

  function showModal(type: ModalType, frame?: Frame, variant?: FrameVariant) {
    resetForm();
    setError("");
    setSuccess("");
    setSelectedFrame(frame ?? null);
    setSelectedVariant(variant ?? null);
    setModal(type);
  }

  async function handleCreateFrame(event: React.FormEvent) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await frameService.create({
        id: crypto.randomUUID(),
        brand,
        model,
      });

      setSuccess("Frame added successfully.");
      closeModal();
      await loadFrames();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add frame.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateVariant(event: React.FormEvent) {
    event.preventDefault();

    if (!selectedFrame) return;

    try {
      setSaving(true);
      setError("");

      await frameService.createVariant({
        id: crypto.randomUUID(),
        frameId: selectedFrame.id,
        color,
        size,
        purchasePrice: Number(purchasePrice),
        sellingPrice: Number(sellingPrice),
        reorderLevel: Number(reorderLevel),
      });

      setSuccess("Frame variant added successfully.");
      closeModal();
      await loadFrames();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to add variant."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleStock(event: React.FormEvent) {
    event.preventDefault();

    if (!selectedVariant) return;

    try {
      setSaving(true);
      setError("");

      const data = {
        frameVariantId: selectedVariant.id,
        quantity: Number(quantity),
        note: stockNote,
      };

      if (modal === "opening") {
        await frameService.addOpeningStock(data);
      } else {
        await frameService.adjustStock(data);
      }

      setSuccess("Stock updated successfully.");
      closeModal();
      await loadFrames();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update stock."
      );
    } finally {
      setSaving(false);
    }
  }

  async function openHistory(variant: FrameVariant) {
    try {
      setError("");
      setSelectedVariant(variant);
      setHistory(await frameService.getStockHistory(variant.id));
      setModal("history");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load stock history."
      );
    }
  }

  return (
    <div className="frames-page">
      <div className="frames-heading">
        <div>
          <h1>Frames Inventory</h1>
          <p>Manage frame models, variants and stock levels.</p>
        </div>

        <button
          className="frames-primary-button"
          onClick={() => showModal("frame")}
        >
          <Plus size={18} />
          Add New Frame
        </button>
      </div>

      {error && <div className="frames-alert error">{error}</div>}
      {success && <div className="frames-alert success">{success}</div>}

      <div className="frames-stats">
        <div className="frames-stat-card">
          <div className="frames-stat-icon blue"><Glasses /></div>
          <div>
            <span>Total Models</span>
            <h2>{totalModels}</h2>
          </div>
        </div>

        <div className="frames-stat-card">
          <div className="frames-stat-icon purple"><Layers /></div>
          <div>
            <span>Total Variants</span>
            <h2>{totalVariants}</h2>
          </div>
        </div>

        <div className="frames-stat-card">
          <div className="frames-stat-icon green"><Package /></div>
          <div>
            <span>Available Stock</span>
            <h2>{totalAvailable}</h2>
          </div>
        </div>

        <div className="frames-stat-card">
          <div className="frames-stat-icon orange"><AlertTriangle /></div>
          <div>
            <span>Low Stock Variants</span>
            <h2>{lowStock}</h2>
          </div>
        </div>
      </div>

      <div className="frames-panel">
        <div className="frames-toolbar">
          <div>
            <h3>Frame Catalogue</h3>
            <p>Search and manage your frame collection.</p>
          </div>

          <div className="frames-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search brand or model..."
            />
          </div>

          <button
            className="frames-icon-button"
            onClick={() => void loadFrames()}
            title="Refresh"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {loading ? (
          <div className="frames-empty">Loading frames...</div>
        ) : filteredFrames.length === 0 ? (
          <div className="frames-empty">
            <Glasses size={42} />
            <strong>No frames found</strong>
            <span>
              Add your first frame or try another search.
            </span>
          </div>
        ) : (
          <div className="frames-list">
            {filteredFrames.map((frame) => (
              <div className="frame-card" key={frame.id}>
                <div className="frame-card-heading">
                  <div>
                    <h3>{frame.brand}</h3>
                    <span>Model: {frame.model}</span>
                  </div>

                  <button
                    className="frames-secondary-button"
                    onClick={() => showModal("variant", frame)}
                  >
                    <Plus size={16} />
                    Add Variant
                  </button>
                </div>

                {(frame.variants ?? []).length === 0 ? (
                  <div className="no-variants">
                    No variants added yet.
                  </div>
                ) : (
                  <div className="frames-table-wrapper">
                    <table className="frames-table">
                      <thead>
                        <tr>
                          <th>Colour</th>
                          <th>Size</th>
                          <th>Purchase Price</th>
                          <th>Selling Price</th>
                          <th>Physical</th>
                          <th>Reserved</th>
                          <th>Available</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {(frame.variants ?? []).map((variant) => (
                          <tr key={variant.id}>
                            <td>{variant.color}</td>
                            <td>{variant.size}</td>
                            <td>₹{variant.purchasePrice.toFixed(2)}</td>
                            <td>₹{variant.sellingPrice.toFixed(2)}</td>
                            <td>{variant.physicalQuantity}</td>
                            <td>{variant.reservedQuantity}</td>
                            <td>
                              <span
                                className={
                                  variant.availableQuantity <= variant.reorderLevel
                                    ? "stock-badge low"
                                    : "stock-badge"
                                }
                              >
                                {variant.availableQuantity}
                              </span>
                            </td>
                            <td>
                              <div className="frame-actions">
                                <button
                                  title="Opening stock"
                                  onClick={() => showModal("opening", frame, variant)}
                                >
                                  <ArrowDownToLine size={16} />
                                </button>

                                <button
                                  title="Adjust stock"
                                  onClick={() => showModal("adjustment", frame, variant)}
                                >
                                  <ArrowUpDown size={16} />
                                </button>

                                <button
                                  title="Stock history"
                                  onClick={() => void openHistory(variant)}
                                >
                                  <History size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {modal && (
        <div className="frames-modal-overlay" onClick={closeModal}>
          <div
            className="frames-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="frames-modal-heading">
              <h2>
                {modal === "frame" && "Add New Frame"}
                {modal === "variant" && "Add Frame Variant"}
                {modal === "opening" && "Add Opening Stock"}
                {modal === "adjustment" && "Adjust Stock"}
                {modal === "history" && "Stock Movement History"}
              </h2>

              <button onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            {modal === "frame" && (
              <form onSubmit={handleCreateFrame} className="frames-form">
                <label>
                  Brand Name *
                  <input
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    placeholder="e.g. Ray-Ban"
                    required
                  />
                </label>

                <label>
                  Model *
                  <input
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                    placeholder="e.g. Aviator"
                    required
                  />
                </label>

                <button disabled={saving} className="frames-primary-button">
                  {saving ? "Saving..." : "Save Frame"}
                </button>
              </form>
            )}

            {modal === "variant" && (
              <form onSubmit={handleCreateVariant} className="frames-form">
                <div className="selected-frame-info">
                  {selectedFrame?.brand} – {selectedFrame?.model}
                </div>

                <label>
                  Colour *
                  <input
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                    placeholder="e.g. Black"
                    required
                  />
                </label>

                <label>
                  Size *
                  <input
                    value={size}
                    onChange={(event) => setSize(event.target.value)}
                    placeholder="e.g. 52-18-140"
                    required
                  />
                </label>

                <label>
                  Purchase Price (₹) *
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={purchasePrice}
                    onChange={(event) => setPurchasePrice(event.target.value)}
                    required
                  />
                </label>

                <label>
                  Selling Price (₹) *
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={sellingPrice}
                    onChange={(event) => setSellingPrice(event.target.value)}
                    required
                  />
                </label>

                <label>
                  Low Stock Alert Level
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={reorderLevel}
                    onChange={(event) => setReorderLevel(event.target.value)}
                  />
                </label>

                <button disabled={saving} className="frames-primary-button">
                  {saving ? "Saving..." : "Save Variant"}
                </button>
              </form>
            )}

            {(modal === "opening" || modal === "adjustment") && (
              <form onSubmit={handleStock} className="frames-form">
                <div className="selected-frame-info">
                  {selectedFrame?.brand} – {selectedFrame?.model}
                  <br />
                  {selectedVariant?.color} / {selectedVariant?.size}
                </div>

                {modal === "adjustment" && (
                  <p className="stock-instruction">
                    Use a positive quantity to add stock and a negative
                    quantity to remove stock.
                  </p>
                )}

                <label>
                  Quantity *
                  <input
                    type="number"
                    step="1"
                    min={modal === "opening" ? "1" : undefined}
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    placeholder={modal === "opening" ? "Enter quantity" : "e.g. 5 or -2"}
                    required
                  />
                </label>

                <label>
                  Note
                  <textarea
                    value={stockNote}
                    onChange={(event) => setStockNote(event.target.value)}
                    placeholder="Optional stock note"
                  />
                </label>

                <button disabled={saving} className="frames-primary-button">
                  {saving ? "Saving..." : "Update Stock"}
                </button>
              </form>
            )}

            {modal === "history" && (
              <div className="history-list">
                {history.length === 0 ? (
                  <div className="frames-empty">No stock movements yet.</div>
                ) : (
                  history.map((movement) => (
                    <div className="history-item" key={movement.id}>
                      <div>
                        <strong>{movement.movementType.replaceAll("_", " ")}</strong>
                        <span>
                          {new Date(movement.createdAt).toLocaleString("en-IN")}
                        </span>
                        {movement.note && <p>{movement.note}</p>}
                      </div>

                      <strong
                        className={movement.quantity > 0 ? "positive" : "negative"}
                      >
                        {movement.quantity > 0 ? "+" : ""}
                        {movement.quantity}
                      </strong>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Frames;
