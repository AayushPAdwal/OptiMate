
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Glasses,
  Loader2,
} from "lucide-react";
import "./OrderForm.css";

type Prescription = Awaited<
  ReturnType<typeof window.prescriptionAPI.getByCustomer>
>[number];

type OrderItemInput = Parameters<
  typeof window.orderAPI.create
>[0]["items"][number];

type CreateOrderInput = Parameters<
  typeof window.orderAPI.create
>[0];

type UpdateOrderInput = Parameters<
  typeof window.orderAPI.update
>[0];

type ExistingOrder = Awaited<
  ReturnType<typeof window.orderAPI.getByCustomer>
>[number];

type OrderFormProps = {
  customerId: string;
  order?: ExistingOrder;
  onCancel: () => void;
  onCreated: () => void;
};

type ItemForm = {
  id: string;
  prescriptionId: string;

  frameType: string;
visionRight: string;
visionLeft: string;
  frameVariantId: string;
  frameBrand: string;
  frameModel: string;
  frameColor: string;
  frameSize: string;
  lensBrand: string;
  lensType: string;
  lensIndex: string;
  lensCoating: string;
  quantity: number;
  frameUnitPrice: number;
  lensUnitPrice: number;
  discount: number;
  sphRight: string;
  cylRight: string;
  axisRight: string;
  addRight: string;
  sphLeft: string;
  cylLeft: string;
  axisLeft: string;
  addLeft: string;
  pdDistance: string;
  pdNear: string;
  notes: string;
};

const createEmptyItem = (): ItemForm => ({
  id: crypto.randomUUID(),
  prescriptionId: "",

  frameType: "",
visionRight: "",
visionLeft: "",
  frameVariantId: "",
  frameBrand: "",
  frameModel: "",
  frameColor: "",
  frameSize: "",
  lensBrand: "",
  lensType: "",
  lensIndex: "",
  lensCoating: "",
  quantity: 1,
  frameUnitPrice: 0,
  lensUnitPrice: 0,
  discount: 0,
  sphRight: "",
  cylRight: "",
  axisRight: "",
  addRight: "",
  sphLeft: "",
  cylLeft: "",
  axisLeft: "",
  addLeft: "",
  pdDistance: "",
  pdNear: "",
  notes: "",
});

const numberOrNull = (value: string): number | null =>
  value.trim() === "" ? null : Number(value);

const toDateInputValue = (
  value: Date | string | null | undefined
): string => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
};

function OrderForm({
  customerId,
  order,
  onCancel,
  onCreated,
}: OrderFormProps) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loadingPrescriptions, setLoadingPrescriptions] = useState(true);
  const [frames, setFrames] = useState<
  Awaited<ReturnType<typeof window.frameAPI.getAll>>
>([]);

const [loadingFrames, setLoadingFrames] = useState(true);
const [framePickerItemId, setFramePickerItemId] = useState<string | null>(null);
const [frameSearch, setFrameSearch] = useState("");
  const [items, setItems] = useState<ItemForm[]>([createEmptyItem()]);
  const getTodayLocalDate = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

  const [orderDate, setOrderDate] = useState(getTodayLocalDate());

const [advancePaymentMethod, setAdvancePaymentMethod] =
  useState<NonNullable<CreateOrderInput["advancePaymentMethod"]>>("Cash");

const [advancePaymentDate, setAdvancePaymentDate] =
  useState(getTodayLocalDate());

const [advanceTransactionReference, setAdvanceTransactionReference] =
  useState("");

  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");
  const [orderDiscount, setOrderDiscount] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const [status, setStatus] = useState("Pending");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load customer prescriptions.
  useEffect(() => {
    let active = true;

    const loadPrescriptions = async () => {
      try {
        const result =
          await window.prescriptionAPI.getByCustomer(customerId);

        if (active) {
          setPrescriptions(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load prescriptions."
          );
        }
      } finally {
        if (active) {
          setLoadingPrescriptions(false);
        }
      }
    };

    void loadPrescriptions();

    return () => {
      active = false;
    };
  }, [customerId]);

  // Load frame inventory and available stock.
useEffect(() => {
  let active = true;

  const loadFrames = async () => {
    try {
      const result = await window.frameAPI.getAll();

      if (active) {
        setFrames(result);
      }
    } catch (err) {
      if (active) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load frame inventory."
        );
      }
    } finally {
      if (active) {
        setLoadingFrames(false);
      }
    }
  };

  void loadFrames();

  return () => {
    active = false;
  };
}, []);

  // Load existing order details when editing.
  useEffect(() => {
    if (!order) {
      setOrderDate(getTodayLocalDate());
setExpectedDeliveryDate("");
setOrderDiscount(0);
setAdvanceAmount(0);
setAdvancePaymentMethod("Cash");
setAdvancePaymentDate(getTodayLocalDate());
setAdvanceTransactionReference("");
setStatus("Pending");
setNotes("");
setItems([createEmptyItem()]);
      return;
    }

    setOrderDate(toDateInputValue(order.orderDate));
    setExpectedDeliveryDate(
      toDateInputValue(order.expectedDeliveryDate)
    );
    setOrderDiscount(order.discount ?? 0);
    setAdvanceAmount(order.advanceAmount ?? 0);
    setStatus(order.status);
    setNotes(order.notes ?? "");

    setItems(
      order.items.length > 0
        ? order.items.map((item) => ({
            id: crypto.randomUUID(),
prescriptionId: item.prescriptionId ?? "",
frameType: item.frameType ?? "",
visionRight: item.visionRight ?? "",
visionLeft: item.visionLeft ?? "",
frameVariantId: item.frameVariantId ?? "",
frameBrand: item.frameBrand ?? "",
frameModel: item.frameModel ?? "",
frameColor: item.frameColor ?? "",
frameSize: item.frameSize ?? "",
            lensBrand: item.lensBrand ?? "",
            lensType: item.lensType ?? "",
            lensIndex: item.lensIndex ?? "",
            lensCoating: item.lensCoating ?? "",
            quantity: item.quantity ?? 1,

            // Legacy orders used one combined unitPrice.
            // Keep that amount in the frame price for compatibility.
            frameUnitPrice:
              item.frameUnitPrice ?? item.unitPrice ?? 0,
            lensUnitPrice: item.lensUnitPrice ?? 0,

            discount: item.discount ?? 0,
            sphRight: item.sphRight?.toString() ?? "",
            cylRight: item.cylRight?.toString() ?? "",
            axisRight: item.axisRight?.toString() ?? "",
            addRight: item.addRight?.toString() ?? "",
            sphLeft: item.sphLeft?.toString() ?? "",
            cylLeft: item.cylLeft?.toString() ?? "",
            axisLeft: item.axisLeft?.toString() ?? "",
            addLeft: item.addLeft?.toString() ?? "",
            pdDistance: item.pdDistance?.toString() ?? "",
            pdNear: item.pdNear?.toString() ?? "",
            notes: item.notes ?? "",
          }))
        : [createEmptyItem()]
    );
  }, [order]);

  const updateItem = (
    itemId: string,
    field: keyof ItemForm,
    value: string | number
  ) => {
    setItems((current) =>
      current.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      )
    );
  };

 const selectFrameVariant = (itemId: string, variantId: string) => {
  const selectedFrame = frames.find((frame) =>
    (frame.variants ?? []).some((variant) => variant.id === variantId)
  );

  const selectedVariant = selectedFrame?.variants?.find(
    (variant) => variant.id === variantId
  );

  setItems((current) =>
    current.map((item) => {
      if (item.id !== itemId) return item;

      if (!selectedVariant || !selectedFrame) {
        return {
          ...item,
          frameVariantId: "",
          frameType: "",
        };
      }

      return {
        ...item,
        frameVariantId: selectedVariant.id,
        frameBrand: selectedFrame.brand,
        frameModel: selectedVariant.model,
        frameColor: selectedVariant.color,
        frameSize: selectedVariant.size,
        frameType: selectedFrame.frameType ?? "",
        frameUnitPrice: selectedVariant.sellingPrice,
      };
    })
  );

  setFramePickerItemId(null);
  setFrameSearch("");
};

  const addItem = () => {
    setItems((current) => [...current, createEmptyItem()]);
  };

  const removeItem = (itemId: string) => {
    setItems((current) =>
      current.length > 1
        ? current.filter((item) => item.id !== itemId)
        : current
    );
  };

  const selectPrescription = (
    itemId: string,
    prescriptionId: string
  ) => {
    const prescription = prescriptions.find(
      (entry) => entry.id === prescriptionId
    );

    setItems((current) =>
      current.map((item) => {
        if (item.id !== itemId) return item;

        if (!prescription) {
          return {
            ...item,
            prescriptionId: "",
            sphRight: "",
            cylRight: "",
            axisRight: "",
            addRight: "",
            sphLeft: "",
            cylLeft: "",
            axisLeft: "",
            addLeft: "",
            visionRight: "",
            visionLeft: "",
            pdDistance: "",
            pdNear: "",
          };
        }

        return {
          ...item,
          prescriptionId,
          sphRight: prescription.sphRight?.toString() ?? "",
          cylRight: prescription.cylRight?.toString() ?? "",
          axisRight: prescription.axisRight?.toString() ?? "",
          addRight: prescription.addRight?.toString() ?? "",
          sphLeft: prescription.sphLeft?.toString() ?? "",
          cylLeft: prescription.cylLeft?.toString() ?? "",
          axisLeft: prescription.axisLeft?.toString() ?? "",
          addLeft: prescription.addLeft?.toString() ?? "",
          visionRight: prescription.visionRight?.toString() ?? "",
          visionLeft: prescription.visionLeft?.toString() ?? "",
          pdDistance: prescription.pdDistance?.toString() ?? "",
          pdNear: prescription.pdNear?.toString() ?? "",
        };
      })
    );
  };

  // Calculate item subtotal using separate frame and lens prices.
  const subtotal = items.reduce((sum, item) => {
    const frameTotal = item.quantity * item.frameUnitPrice;
    const lensTotal = item.quantity * item.lensUnitPrice;

    return (
      sum +
      Math.max(0, frameTotal + lensTotal - item.discount)
    );
  }, 0);

  const totalAmount = Math.max(0, subtotal - orderDiscount);

  const recordedPayments = order?.payments ?? [];
  const hasPaymentHistory = Boolean(
  order && recordedPayments.length > 0
);

const paidAmount = order
  ? recordedPayments.length > 0
    ? recordedPayments.reduce(
        (sum, payment) => sum + payment.amount,
        0
      )
    : order.advanceAmount ?? 0
  : advanceAmount;

const balanceDue = Math.max(0, totalAmount - paidAmount);

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const updateNumericField = (
    itemId: string,
    field: keyof ItemForm,
    value: string
  ) => {
    const parsed = value === "" ? 0 : Number(value);

    updateItem(
      itemId,
      field,
      Number.isFinite(parsed) ? Math.max(0, parsed) : 0
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!orderDate) {
      setError("Please select an order date.");
      return;
    }

    if (
      expectedDeliveryDate &&
      expectedDeliveryDate < orderDate
    ) {
      setError("Expected delivery date cannot be before the order date.");
      return;
    }

    if (items.some((item) => !item.frameBrand && !item.lensType)) {
      setError("Enter at least a frame brand or lens type for every item.");
      return;
    }

    if (items.some((item) => item.quantity < 1)) {
      setError("Every item must have a quantity of at least 1.");
      return;
    }

    if (
      items.some(
        (item) =>
          item.discount >
          item.quantity *
            (item.frameUnitPrice + item.lensUnitPrice)
      )
    ) {
      setError("An item discount cannot exceed that item's gross price.");
      return;
    }

    if (orderDiscount > subtotal) {
      setError("Order discount cannot exceed the subtotal.");
      return;
    }

    if (advanceAmount > totalAmount) {
      setError("Advance payment cannot exceed the order total.");
      return;
    }

    const payloadItems: OrderItemInput[] = items.map((item) => ({
      id: item.id,
      prescriptionId: item.prescriptionId || null,
      frameType: item.frameType || null,
visionRight: item.visionRight || null,
visionLeft: item.visionLeft || null,
      frameVariantId: item.frameVariantId || null,
frameSize: item.frameSize || null,  
      frameBrand: item.frameBrand || null,
      frameModel: item.frameModel || null,
      frameColor: item.frameColor || null,
      lensBrand: item.lensBrand || null,
      lensType: item.lensType || null,
      lensIndex: item.lensIndex || null,
      lensCoating: item.lensCoating || null,
      quantity: item.quantity,
      frameUnitPrice: item.frameUnitPrice,
      lensUnitPrice: item.lensUnitPrice,
      discount: item.discount,
      sphRight: numberOrNull(item.sphRight),
      cylRight: numberOrNull(item.cylRight),
      axisRight: numberOrNull(item.axisRight),
      addRight: numberOrNull(item.addRight),
      sphLeft: numberOrNull(item.sphLeft),
      cylLeft: numberOrNull(item.cylLeft),
      axisLeft: numberOrNull(item.axisLeft),
      addLeft: numberOrNull(item.addLeft),
      pdDistance: numberOrNull(item.pdDistance),
      pdNear: numberOrNull(item.pdNear),
      notes: item.notes || null,
    }));

    

    
    try {
      setSaving(true);

      if (order) {
        const updatePayload: UpdateOrderInput = {
          id: order.id,
          orderDate,
          expectedDeliveryDate: expectedDeliveryDate || null,
          status,
          notes: notes || null,

          // Keep financial details unchanged when payment history exists.
          ...(hasPaymentHistory
            ? {}
            : {
                discount: orderDiscount,
                items: payloadItems,
              }),
        };

        await window.orderAPI.update(updatePayload);
      } else {
        const createPayload: CreateOrderInput = {
          id: crypto.randomUUID(),
          customerId,
          orderDate,
          expectedDeliveryDate: expectedDeliveryDate || null,
          status,
          discount: orderDiscount,

          // OptiMate currently does not charge GST.
          taxAmount: 0,

          advanceAmount,
          advancePaymentMethod:
            advanceAmount > 0 ? advancePaymentMethod : undefined,
          advancePaymentDate:
            advanceAmount > 0 ? advancePaymentDate : undefined,
          advanceTransactionReference:
            advanceAmount > 0
              ? advanceTransactionReference.trim() || null
              : null,

          notes: notes || null,
          items: payloadItems,
        };

        await window.orderAPI.create(createPayload);
      }

      onCreated();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : order
            ? "Unable to update the order."
            : "Unable to save the order."
      );
    } finally {
      setSaving(false);
    }

  };

  const renderPowerField = (
    item: ItemForm,
    field: keyof ItemForm,
    label: string
  ) => (
    <label className="order-field">
      <span>{label}</span>
      <input
        type="number"
        step="0.25"
        value={String(item[field])}
        onChange={(event) =>
          updateItem(item.id, field, event.target.value)
        }
        placeholder="0.00"
      />
    </label>
  );
const renderVisionField = (
  item: ItemForm,
  field: "visionRight" | "visionLeft"
) => (
  <label className="order-field">
    <input
      type="text"
      value={item[field]}
      onChange={(event) =>
        updateItem(item.id, field, event.target.value)
      }
      placeholder="e.g. 6/6"
    />
  </label>
);
  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <div className="order-form-header">
        <div>
          <button
            type="button"
            className="order-back-button"
            onClick={onCancel}
          >
            <ArrowLeft size={17} />
            Back to orders
          </button>

          <h2>{order ? "Edit Order" : "Create New Order"}</h2>

          <p>
            {order
              ? `Update details for order ${order.orderNumber}.`
              : "Add spectacle items and order details for this customer."}
          </p>
        </div>

        <div className="order-form-header-icon">
          <Glasses size={25} />
        </div>
      </div>

      {error && <div className="order-form-error">{error}</div>}

    

      <fieldset
  className="order-financial-lock"
  disabled={hasPaymentHistory}
>
      <div className="order-items-heading">
        <div>
          <h3>Spectacle Items</h3>
          <p>Add one or more pairs to this order.</p>
        </div>

        <button
          type="button"
          className="order-add-item-button"
          onClick={addItem}
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>

      {items.map((item, index) => (
        <section className="order-item-card" key={item.id}>
          <div className="order-item-card-header">
            <h4>Item {index + 1}</h4>

            <button
              type="button"
              className="order-remove-item"
              onClick={() => removeItem(item.id)}
              disabled={items.length === 1}
              title="Remove item"
            >
              <Trash2 size={17} />
            </button>
          </div>

          <div className="order-form-grid">
            <label className="order-field order-field-wide">
              <span>Prescription</span>
              <select
                value={item.prescriptionId}
                onChange={(event) =>
                  selectPrescription(item.id, event.target.value)
                }
                disabled={loadingPrescriptions}
              >
                <option value="">
                  {loadingPrescriptions
                    ? "Loading prescriptions..."
                    : "Manual Order — No Prescription"}
                </option>

                {prescriptions.map((prescription) => (
                  <option key={prescription.id} value={prescription.id}>
                    {prescription.source} —{" "}
                    {new Date(
                      prescription.prescriptionDate
                    ).toLocaleDateString("en-IN")}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <h5>Frame Details</h5>
          <div className="order-form-grid">
  <div className="order-field order-field-wide">
    <span>Select Frame from Inventory</span>

    <button
      type="button"
      className="order-add-item-button"
      onClick={() => {
        setFramePickerItemId(item.id);
        setFrameSearch("");
      }}
      disabled={loadingFrames}
    >
      {loadingFrames ? "Loading Frames..." : "Select from Inventory"}
    </button>

    {item.frameVariantId && (
      <p className="order-payment-lock-notice">
        Selected: {item.frameBrand} — {item.frameModel} —{" "}
        {item.frameColor} — {item.frameSize}
        {" | "}Type: {item.frameType || "Not specified"}
        {" | "}Available:{" "}
        {frames
          .flatMap((frame) => frame.variants ?? [])
          .find((variant) => variant.id === item.frameVariantId)
          ?.availableQuantity ?? 0}
        <button
          type="button"
          onClick={() => selectFrameVariant(item.id, "")}
        >
          Clear selection
        </button>
      </p>
    )}
  </div>
</div>

{framePickerItemId === item.id && (
  <div className="frame-picker-overlay">
    <div
      className="frame-picker-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Select frame from inventory"
    >
      <div className="frame-picker-header">
        <h3>Select Frame</h3>
        <button
          type="button"
          onClick={() => setFramePickerItemId(null)}
        >
          ✕
        </button>
      </div>

      <input
        type="search"
        value={frameSearch}
        onChange={(event) => setFrameSearch(event.target.value)}
        placeholder="Search brand, model, colour, size or type..."
        autoFocus
      />

      <div className="frame-picker-results">
        {frames.flatMap((frame) =>
          (frame.variants ?? []).map((variant) => ({
            ...variant,
            brand: frame.brand,
            frameType: frame.frameType ?? "",
          }))
        )
          .filter((variant) => {
            const search = frameSearch.toLowerCase().trim();
            const searchable = [
              variant.brand,
              variant.model,
              variant.color,
              variant.size,
              variant.frameType,
            ].join(" ").toLowerCase();

            return searchable.includes(search);
          })
          .map((variant) => (
            <button
              type="button"
              key={variant.id}
              className="frame-picker-result"
              disabled={
                !variant.isActive ||
                (variant.availableQuantity <= 0 &&
                  item.frameVariantId !== variant.id)
              }
              onClick={() =>
                selectFrameVariant(item.id, variant.id)
              }
            >
              <strong>
                {variant.brand} — {variant.model}
              </strong>
              <span>
                {variant.color} | {variant.size} |{" "}
                {variant.frameType || "Type not specified"}
              </span>
              <span>
                Available: {variant.availableQuantity} | ₹
                {variant.sellingPrice.toFixed(2)}
                {!variant.isActive ? " | Inactive" : ""}
              </span>
            </button>
          ))}

        {frames.every((frame) =>
          (frame.variants ?? []).every((variant) => {
            const search = frameSearch.toLowerCase().trim();
            return ![
              frame.brand,
              variant.model,
              variant.color,
              variant.size,
              frame.frameType,
            ].join(" ").toLowerCase().includes(search);
          })
        ) && (
          <p>No matching frames found.</p>
        )}
      </div>
    </div>
  </div>
)}



          <div className="order-form-grid">

            <label className="order-field">
  <span>Frame Type</span>
  <input
    value={item.frameType}
    onChange={(event) =>
      updateItem(item.id, "frameType", event.target.value)
    }
    placeholder="Frame type"
  />
</label>
            <label className="order-field">

              <span>Frame Brand</span>
              <input
                value={item.frameBrand}
                onChange={(event) =>
                  updateItem(item.id, "frameBrand", event.target.value)
                }
                placeholder="e.g. Ray-Ban"
              />
            </label>

            <label className="order-field">
              <span>Frame Model</span>
              <input
                value={item.frameModel}
                onChange={(event) =>
                  updateItem(item.id, "frameModel", event.target.value)
                }
                placeholder="Model"
              />
            </label>

            <label className="order-field">
              <span>Frame Color</span>
              <input
                value={item.frameColor}
                onChange={(event) =>
                  updateItem(item.id, "frameColor", event.target.value)
                }
                placeholder="Color"
              />
            </label>

            <label className="order-field">
  <span>Frame Size</span>
  <input
    value={item.frameSize}
    onChange={(event) =>
      updateItem(item.id, "frameSize", event.target.value)
    }
    placeholder="e.g. 52"
  />
</label>
          </div>

          <h5>Lens Details</h5>

          <div className="order-form-grid">
            <label className="order-field">
              <span>Lens Brand</span>
              <input
                value={item.lensBrand}
                onChange={(event) =>
                  updateItem(item.id, "lensBrand", event.target.value)
                }
                placeholder="Lens brand"
              />
            </label>

            <label className="order-field">
  <span>Lens Type</span>
  <select
    value={item.lensType}
    onChange={(event) =>
      updateItem(item.id, "lensType", event.target.value)
    }
  >
    <option value="">Select lens type</option>
    <option value="CR Single Vision">CR Single Vision</option>
    <option value="CR Bifocal">CR Bifocal</option>
    <option value="CR Progressive">CR Progressive</option>
    <option value="CR Poly">CR Poly</option>
    <option value="Glass">Glass</option>
  </select>
</label>

            <label className="order-field">
              <span>Lens Index</span>
              <select
                value={item.lensIndex}
                onChange={(event) =>
                  updateItem(item.id, "lensIndex", event.target.value)
                }
              >
                <option value="">Select index</option>
                <option value="1.50">1.50</option>
                <option value="1.56">1.56</option>
                <option value="1.59">1.59</option>
                <option value="1.60">1.60</option>
                <option value="1.67">1.67</option>
                <option value="1.74">1.74</option>
              </select>
            </label>

          <div className="order-field">
  <span>Lens Coating</span>

  <div className="lens-coating-options">
    {["HC", "ARC", "Blue Block", "PG HC", "PG ARC"].map(
      (coating) => {
        const selected = item.lensCoating
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean)
          .includes(coating);

        return (
          <label key={coating}>
            <input
              type="checkbox"
              checked={selected}
              onChange={(event) => {
                const current = item.lensCoating
                  .split(",")
                  .map((value) => value.trim())
                  .filter(Boolean);

                const updated = event.target.checked
                  ? [...current, coating]
                  : current.filter((value) => value !== coating);

                updateItem(
                  item.id,
                  "lensCoating",
                  updated.join(", ")
                );
              }}
            />
            {coating}
          </label>
        );
      }
    )}
  </div>
</div>
</div>

          <h5>Prescription Power</h5>

          <div className="order-prescription-table">
            <div className="order-prescription-row order-prescription-labels">
              <span>Eye</span>
              <span>SPH</span>
              <span>CYL</span>
              <span>AXIS</span>
              <span>ADD</span>
              <span>Vision</span>
            </div>

            <div className="order-prescription-row">
              <strong>Right</strong>
              {renderPowerField(item, "sphRight", "SPH")}
              {renderPowerField(item, "cylRight", "CYL")}
              {renderPowerField(item, "axisRight", "AXIS")}
              {renderPowerField(item, "addRight", "ADD")}
              {renderVisionField(item, "visionRight")}
            </div>

            <div className="order-prescription-row">
              <strong>Left</strong>
              {renderPowerField(item, "sphLeft", "SPH")}
              {renderPowerField(item, "cylLeft", "CYL")}
              {renderPowerField(item, "axisLeft", "AXIS")}
              {renderPowerField(item, "addLeft", "ADD")}
              {renderVisionField(item, "visionLeft")}
            </div>
          </div>

          <div className="order-form-grid order-pd-grid">
            <label className="order-field">
              <span>PD Distance</span>
              <input
                type="number"
                step="0.5"
                value={item.pdDistance}
                onChange={(event) =>
                  updateItem(item.id, "pdDistance", event.target.value)
                }
                placeholder="e.g. 62"
              />
            </label>

            <label className="order-field">
              <span>PD Near</span>
              <input
                type="number"
                step="0.5"
                value={item.pdNear}
                onChange={(event) =>
                  updateItem(item.id, "pdNear", event.target.value)
                }
                placeholder="Optional"
              />
            </label>
          </div>

          <h5>Pricing</h5>

          <div className="order-form-grid">
            <label className="order-field">
              <span>Quantity</span>
              <input
                type="number"
                min="1"
                step="1"
                value={item.quantity}
                onChange={(event) =>
                  updateNumericField(item.id, "quantity", event.target.value)
                }
              />
            </label>

            <label className="order-field">
              <span>Frame Price (₹)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.frameUnitPrice}
                onChange={(event) =>
                  updateNumericField(
                    item.id,
                    "frameUnitPrice",
                    event.target.value
                  )
                }
                placeholder="0.00"
              />
            </label>

            <label className="order-field">
              <span>Lens Price (₹)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.lensUnitPrice}
                onChange={(event) =>
                  updateNumericField(
                    item.id,
                    "lensUnitPrice",
                    event.target.value
                  )
                }
                placeholder="0.00"
              />
            </label>

            <label className="order-field">
              <span>Item Discount (₹)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.discount}
                onChange={(event) =>
                  updateNumericField(item.id, "discount", event.target.value)
                }
              />
            </label>
          </div>

          <div className="order-item-pricing-summary">
            <div>
              <span>Frame Total</span>
              <strong>
                ₹{(item.quantity * item.frameUnitPrice).toFixed(2)}
              </strong>
            </div>

            <div>
              <span>Lens Total</span>
              <strong>
                ₹{(item.quantity * item.lensUnitPrice).toFixed(2)}
              </strong>
            </div>

            <div>
              <span>Gross Amount</span>
              <strong>
                ₹
                {(
                  item.quantity *
                  (item.frameUnitPrice + item.lensUnitPrice)
                ).toFixed(2)}
              </strong>
            </div>

            <div>
              <span>Item Discount</span>
              <strong>− ₹{item.discount.toFixed(2)}</strong>
            </div>

            <div className="order-item-total">
              <span>Final Item Total</span>
              <strong>
                ₹
                {Math.max(
                  0,
                  item.quantity *
                    (item.frameUnitPrice + item.lensUnitPrice) -
                    item.discount
                ).toFixed(2)}
              </strong>
            </div>
          </div>
        </section>
      ))}
      </fieldset>

{hasPaymentHistory && (
  <p className="order-payment-lock-notice">
    This order has recorded payments. Item details, prices and discounts
    are locked to protect payment history.
  </p>
)}

      <section className="order-form-section">
        <h3>Payment Summary</h3>

        <div className="order-form-grid">
          <label className="order-field">
            <span>Order Discount (₹)</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={orderDiscount}
              disabled={hasPaymentHistory}
              onChange={(event) =>
                setOrderDiscount(
                  Math.max(0, Number(event.target.value) || 0)
                )
              }
            />
          </label>

          {!order && (
            <label className="order-field">
              <span>Advance Payment (₹)</span>
              <input
                type="number"
                min="0"
                max={totalAmount}
                step="0.01"
                value={advanceAmount}
                onChange={(event) =>
                  setAdvanceAmount(
                    Math.max(0, Number(event.target.value) || 0)
                  )
                }
              />
            </label>
          )}
        </div>

        {!order && advanceAmount > 0 && (
          <>
            <h5>Advance Payment Details</h5>
            <div className="order-form-grid">
              <label className="order-field">
                <span>Payment Method *</span>
                <select
                  value={advancePaymentMethod}
                  onChange={(event) =>
                    setAdvancePaymentMethod(
                      event.target.value as NonNullable<
                        CreateOrderInput["advancePaymentMethod"]
                      >
                    )
                  }
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="order-field">
                <span>Payment Date *</span>
                <input
                  type="date"
                  value={advancePaymentDate}
                  onChange={(event) =>
                    setAdvancePaymentDate(event.target.value)
                  }
                  required
                />
              </label>

              <label className="order-field">
                <span>Transaction Reference (Optional)</span>
                <input
                  value={advanceTransactionReference}
                  onChange={(event) =>
                    setAdvanceTransactionReference(event.target.value)
                  }
                  placeholder="UPI transaction ID"
                />
              </label>
            </div>
          </>
        )}

        {order && (
          <>
            <h5>Recorded Payments</h5>

            {recordedPayments.length > 0 ? (
              recordedPayments.map((payment) => (
                <div key={payment.id} className="order-total-summary">
                  <div>
                    <span>Payment Method</span>
                    <strong>{payment.paymentMethod}</strong>
                  </div>
                  <div>
                    <span>Amount Received</span>
                    <strong>₹{payment.amount.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>Payment Date</span>
                    <strong>
                      {new Date(payment.paymentDate).toLocaleDateString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                  {payment.transactionReference && (
                    <div>
                      <span>Transaction Reference</span>
                      <strong>{payment.transactionReference}</strong>
                    </div>
                  )}
                </div>
              ))
            ) : order.advanceAmount > 0 ? (
              <p>
                Legacy advance payment: ₹{order.advanceAmount.toFixed(2)}.
                Payment method was not recorded.
              </p>
            ) : (
              <p>No payments recorded yet.</p>
            )}

            <p>
              Additional payments can be recorded through the Billing
              payment workflow.
            </p>
          </>
        )}

        <div className="order-total-summary">
          <div>
            <span>Total Quantity</span>
            <strong>{totalItems}</strong>
          </div>
          <div>
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>
          <div>
            <span>Order Discount</span>
            <strong>− ₹{orderDiscount.toFixed(2)}</strong>
          </div>
          <div className="order-grand-total">
            <span>Grand Total</span>
            <strong>₹{totalAmount.toFixed(2)}</strong>
          </div>
          <div>
            <span>Total Received</span>
            <strong>₹{paidAmount.toFixed(2)}</strong>
          </div>
          <div>
            <span>Balance Due</span>
            <strong>₹{balanceDue.toFixed(2)}</strong>
          </div>
        </div>

        <h5>Expected Delivery</h5>
        <div className="order-form-grid">
          <label className="order-field">
            <span>Expected Delivery Date</span>
            <input
              type="date"
              value={expectedDeliveryDate}
              min={orderDate}
              onChange={(event) =>
                setExpectedDeliveryDate(event.target.value)
              }
            />
          </label>
        </div>
      </section>


      <section className="order-form-section">
        <h3>Additional Notes</h3>

        <label className="order-field">
          <span>Order Notes</span>
          <textarea
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Any additional instructions for this order..."
          />
        </label>
      </section>

      <div className="order-form-actions">
        <button
          type="button"
          className="order-cancel-button"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="order-save-button"
          disabled={saving}
        >
          {saving ? (
            <Loader2 size={17} className="order-spinner" />
          ) : (
            <Save size={17} />
          )}

          {saving
            ? order
              ? "Updating Order..."
              : "Saving Order..."
            : order
              ? "Update Order"
              : "Save Order"}
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
