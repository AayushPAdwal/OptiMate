
import { useEffect, useMemo, useState } from "react";
import {
  Receipt,
  Plus,
  RefreshCw,
  Wallet,
  CalendarDays,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";

import "./Billing.css";

type Order = Awaited<
  ReturnType<typeof window.orderAPI.getByCustomer>
>[number];

type Bill = Awaited<
  ReturnType<typeof window.billingAPI.getByCustomer>
>[number];
type ShopProfile = NonNullable<
  Awaited<ReturnType<typeof window.shopProfileAPI.get>>
>;
type PaymentMethod =
  | "Cash"
  | "UPI"
  | "Card"
  | "Bank Transfer"
  | "Other";

type BillingProps = {
  customerId: string;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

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


function escapeHtml(value: unknown) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}


function createInvoiceHtml(
  bill: Bill,
  shopProfile: ShopProfile | null
) {
  const customer = bill.customer;

  const shopName = shopProfile?.shopName?.trim() || "Ganesh Optician";
  const shopAddress = shopProfile?.address?.trim() || "";

  const mobileNumbers = [
    shopProfile?.mobile1,
    shopProfile?.mobile2,
  ].filter(Boolean).join(" / ");

  const whatsappNumbers = [
    shopProfile?.whatsapp1,
    shopProfile?.whatsapp2,
  ].filter(Boolean).join(" / ");

  const logoHtml = shopProfile?.logoDataUrl
    ? `<img class="shop-logo" src="${escapeHtml(
        shopProfile.logoDataUrl
      )}" alt="Shop Logo" />`
    : "";

  const shopDetailsHtml = `
    ${shopAddress ? `<p><strong>Address:</strong> ${escapeHtml(shopAddress)}</p>` : ""}
    ${mobileNumbers ? `<p><strong>Mobile:</strong> ${escapeHtml(mobileNumbers)}</p>` : ""}
    ${whatsappNumbers ? `<p><strong>WhatsApp:</strong> ${escapeHtml(whatsappNumbers)}</p>` : ""}
    ${shopProfile?.email ? `<p><strong>Email:</strong> ${escapeHtml(shopProfile.email)}</p>` : ""}
    ${shopProfile?.gstin ? `<p><strong>GSTIN:</strong> ${escapeHtml(shopProfile.gstin)}</p>` : ""}
  `;

  const orderRows = bill.orders
    .map((billOrder) => {
      const items = billOrder.order.items
        .map((item) => {
          const description = [
            item.frameBrand,
            item.frameModel,
            item.frameColor,
            item.frameSize ? `Size ${item.frameSize}` : null,
          ]
            .filter(Boolean)
            .join(" ");

          const lensDescription = [
            item.lensBrand,
            item.lensType,
            item.lensIndex ? `Index ${item.lensIndex}` : null,
            item.lensCoating,
          ]
            .filter(Boolean)
            .join(" ");

          const frameRow = description
            ? `<tr>
                <td>Frame</td>
                <td>${escapeHtml(description)}</td>
                <td>${item.quantity}</td>
                <td>${formatCurrency(item.frameUnitPrice)}</td>
                <td>${formatCurrency(item.frameTotal)}</td>
              </tr>`
            : "";

          const lensRow = lensDescription
            ? `<tr>
                <td>Lens</td>
                <td>${escapeHtml(lensDescription)}</td>
                <td>${item.quantity}</td>
                <td>${formatCurrency(item.lensUnitPrice)}</td>
                <td>${formatCurrency(item.lensTotal)}</td>
              </tr>`
            : "";

          return frameRow + lensRow;
        })
        .join("");

      return `
        <tr class="order-heading">
          <td colspan="5">Order: ${escapeHtml(
            billOrder.orderNumberSnapshot
          )}</td>
        </tr>
        ${items}
      `;
    })
    .join("");

  const paymentRows = bill.payments.length
    ? bill.payments
        .map(
          (payment) => `
            <tr>
              <td>${formatDate(payment.paymentDate)}</td>
              <td>${escapeHtml(payment.paymentMethod)}</td>
              <td>${escapeHtml(payment.transactionReference || "—")}</td>
              <td>${formatCurrency(payment.amount)}</td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="4">No payments recorded.</td></tr>`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(bill.billNumber)}</title>
      <style>
        * { box-sizing: border-box; }

        body {
          font-family: Arial, sans-serif;
          color: #222;
          font-size: 12px;
          margin: 0;
        }

        h1 { margin: 0; font-size: 23px; }
        h2 { font-size: 15px; margin: 25px 0 10px; }
        p { margin: 5px 0; }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          border-bottom: 2px solid #222;
          padding-bottom: 15px;
        }

        .shop-brand {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          min-width: 0;
        }

        .shop-logo {
          width: 85px;
          height: 85px;
          object-fit: contain;
        }

        .shop-identity {
          min-width: 0;
        }

                .shop-contact {
          margin-top: 9px;
          font-size: 11.5px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .shop-contact p {
          margin: 4px 0;
        }

        .invoice-heading {
          flex-shrink: 0;
          text-align: right;
        }

        .invoice-heading h2 {
          margin: 0 0 8px;
        }

        .muted { color: #666; }

        .details {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin: 20px 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 9px 7px;
          text-align: left;
        }

        th { background: #f2f2f2; }

        .order-heading td {
          background: #f5f5f5;
          font-weight: bold;
        }

        .totals {
          width: 300px;
          margin-left: auto;
          margin-top: 18px;
        }

        .totals td {
          border: none;
          padding: 5px;
        }

        .grand-total {
          font-size: 15px;
          font-weight: bold;
          border-top: 2px solid #222;
        }

        .balance {
          font-weight: bold;
          font-size: 14px;
        }

        .footer {
          margin-top: 35px;
          text-align: center;
          color: #666;
          border-top: 1px solid #ddd;
          padding-top: 12px;
        }

        @page { size: A4; margin: 14mm; }

        @media print {
          body { print-color-adjust: exact; }
        }
      </style>
    </head>

    <body>
      <div class="header">
        <div class="shop-brand">
          ${logoHtml}

          <div class="shop-identity">
            <h1>${escapeHtml(shopName)}</h1>
            <p class="muted">Optical Shop Invoice</p>

            <div class="shop-contact">
              ${shopDetailsHtml}
            </div>
          </div>
        </div>

        <div class="invoice-heading">
          <h2>INVOICE</h2>
          <p><strong>Bill No:</strong> ${escapeHtml(bill.billNumber)}</p>
          <p><strong>Date:</strong> ${formatDate(bill.billDate)}</p>
        </div>
      </div>

      <div class="details">
        <div>
          <strong>Bill To</strong>
          <p>${escapeHtml(customer.name)}</p>
          <p>${escapeHtml(customer.phone)}</p>
          <p>${escapeHtml(customer.email || "")}</p>
          <p>${escapeHtml(customer.address || "")}</p>
        </div>

        <div>
          <strong>Bill Information</strong>
          <p>Orders: ${bill.orders.length}</p>
          <p>Payment status: ${escapeHtml(bill.status)}</p>
        </div>
      </div>

      <h2>Items</h2>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>${orderRows}</tbody>
      </table>

            <table class="totals">
        <tr>
          <td>Subtotal</td>
          <td>${formatCurrency(bill.subtotal)}</td>
        </tr>

        ${
          bill.orderDiscount > 0
            ? `<tr>
                <td>Order discounts</td>
                <td>-${formatCurrency(bill.orderDiscount)}</td>
              </tr>`
            : ""
        }

        ${
          bill.additionalDiscount > 0
            ? `<tr>
                <td>Additional discount</td>
                <td>-${formatCurrency(bill.additionalDiscount)}</td>
              </tr>`
            : ""
        }

        ${
          bill.gstAmount > 0
            ? `<tr>
                <td>GST</td>
                <td>${formatCurrency(bill.gstAmount)}</td>
              </tr>`
            : ""
        }

        <tr class="grand-total">
          <td>Bill Total</td>
          <td>${formatCurrency(bill.totalAmount)}</td>
        </tr>

        <tr>
          <td>Amount Received</td>
          <td>${formatCurrency(bill.paidAmount)}</td>
        </tr>

        <tr class="balance">
          <td>Balance Due</td>
          <td>${formatCurrency(bill.balanceAmount)}</td>
        </tr>
      </table>

      <h2>Payment History</h2>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Method</th>
            <th>Reference</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>${paymentRows}</tbody>
      </table>

      ${
        bill.notes
          ? `<p><strong>Notes:</strong> ${escapeHtml(bill.notes)}</p>`
          : ""
      }

      <div class="footer">
        Thank you for your visit!
      </div>
    </body>
    </html>
  `;
}

async function getInvoiceHtml(bill: Bill) {
  const shopProfile = await window.shopProfileAPI.get();

  return createInvoiceHtml(bill, shopProfile);
}

function Billing({ customerId }: BillingProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [additionalDiscount, setAdditionalDiscount] = useState("0");
  const [billNotes, setBillNotes] = useState("");
  const [showCreateBill, setShowCreateBill] = useState(false);

  const [expandedBillId, setExpandedBillId] = useState<string | null>(null);
  const [paymentBillId, setPaymentBillId] = useState<string | null>(null);

  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Cash");
  const [paymentReference, setPaymentReference] = useState("");
  const [paymentNotes, setPaymentNotes] = useState("");

  async function loadBillingData() {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const [orderResult, billResult] = await Promise.all([
        window.orderAPI.getByCustomer(customerId),
        window.billingAPI.getByCustomer(customerId),
      ]);

      setOrders(orderResult);
      setBills(billResult);
    } catch (err) {
      console.error("Failed to load billing data:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load customer billing information."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadBillingData();
  }, [customerId]);

  const billedOrderIds = useMemo(() => {
    const ids = new Set<string>();

    bills.forEach((bill) => {
      bill.orders.forEach((billOrder) => {
        ids.add(billOrder.orderId);
      });
    });

    return ids;
  }, [bills]);

  const availableOrders = useMemo(() => {
    return orders.filter(
      (order) =>
        order.status !== "Cancelled" &&
        !billedOrderIds.has(order.id)
    );
  }, [orders, billedOrderIds]);

  const selectedOrders = useMemo(() => {
    return availableOrders.filter((order) =>
      selectedOrderIds.includes(order.id)
    );
  }, [availableOrders, selectedOrderIds]);

  const selectedSubtotal = useMemo(() => {
    return selectedOrders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );
  }, [selectedOrders]);

  const selectedAdvances = useMemo(() => {
    return selectedOrders.reduce(
      (sum, order) => sum + order.advanceAmount,
      0
    );
  }, [selectedOrders]);

  const discountValue = Math.max(
    0,
    Number(additionalDiscount) || 0
  );

  const billTotal = Math.max(
    0,
    selectedSubtotal - discountValue
  );

  const selectedBalance = Math.max(
    0,
    billTotal - selectedAdvances
  );

  const totalBilled = bills.reduce(
    (sum, bill) => sum + bill.totalAmount,
    0
  );

  const totalPaid = bills.reduce(
    (sum, bill) => sum + bill.paidAmount,
    0
  );

  const totalOutstanding = bills.reduce(
    (sum, bill) => sum + bill.balanceAmount,
    0
  );

  const paymentBill = bills.find(
  (bill) => bill.id === paymentBillId
) ?? null;
  function toggleOrder(orderId: string) {
    setSelectedOrderIds((previous) =>
      previous.includes(orderId)
        ? previous.filter((id) => id !== orderId)
        : [...previous, orderId]
    );
  }

  function resetBillForm() {
    setSelectedOrderIds([]);
    setAdditionalDiscount("0");
    setBillNotes("");
    setShowCreateBill(false);
  }

  async function handleCreateBill() {
    if (selectedOrders.length === 0) {
      setError("Please select at least one order.");
      return;
    }

    if (!Number.isFinite(discountValue) || discountValue < 0) {
      setError("Enter a valid additional discount.");
      return;
    }

    if (discountValue > selectedSubtotal) {
      setError("Additional discount cannot exceed the selected orders total.");
      return;
    }

    if (selectedAdvances > billTotal) {
      setError(
        "The bill total cannot be lower than the advances already paid."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await window.billingAPI.create({
        id: crypto.randomUUID(),
        customerId,
        orderIds: selectedOrders.map((order) => order.id),
        additionalDiscount: discountValue,
        notes: billNotes.trim() || null,
      });

      resetBillForm();
      await loadBillingData();

      setSuccess("Bill created successfully.");
    } catch (err) {
      console.error("Failed to create bill:", err);
      setError(
        err instanceof Error ? err.message : "Unable to create bill."
      );
    } finally {
      setSaving(false);
    }
  }

  function openPaymentForm(billId: string) {
    setPaymentBillId(billId);
    setPaymentAmount("");
    setPaymentMethod("Cash");
    setPaymentReference("");
    setPaymentNotes("");
    setError("");
    setSuccess("");
  }

  function closePaymentForm() {
    setPaymentBillId(null);
    setPaymentAmount("");
    setPaymentReference("");
    setPaymentNotes("");
  }

  async function handleAddPayment(bill: Bill) {
    const amount = Number(paymentAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter a valid payment amount.");
      return;
    }

    if (amount > bill.balanceAmount) {
      setError(
        `Payment cannot exceed the outstanding balance of ${formatCurrency(
          bill.balanceAmount
        )}.`
      );
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await window.billingAPI.addPayment({
        id: crypto.randomUUID(),
        billId: bill.id,
        amount,
        paymentMethod,
        transactionReference: paymentReference.trim() || null,
        notes: paymentNotes.trim() || null,
      });

      closePaymentForm();
      await loadBillingData();

      setSuccess("Payment recorded successfully.");
    } catch (err) {
      console.error("Failed to record payment:", err);
      setError(
        err instanceof Error ? err.message : "Unable to record payment."
      );
    } finally {
      setSaving(false);
    }
  }


 async function handlePrintBill(bill: Bill) {
  try {
    setSaving(true);
    setError("");
    setSuccess("");

    const invoiceHtml = await getInvoiceHtml(bill);

    await window.billingAPI.print(invoiceHtml);
  } catch (err) {
    console.error("Failed to print bill:", err);
    setError(
      err instanceof Error ? err.message : "Unable to print bill."
    );
  } finally {
    setSaving(false);
  }
}

  async function handleDownloadPdf(bill: Bill) {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const result = await window.billingAPI.exportPdf({
        html: await getInvoiceHtml(bill),
        fileName: bill.billNumber,
      });

      if (result.canceled) {
        return;
      }

      setSuccess(`PDF saved successfully: ${result.filePath}`);
    } catch (err) {
      console.error("Failed to export bill PDF:", err);
      setError(
        err instanceof Error ? err.message : "Unable to download bill PDF."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSendWhatsAppBill(bill: Bill) {
  try {
    setSaving(true);
    setError("");
    setSuccess("");

    const phone = bill.customer.phone?.trim();

    if (!phone) {
      setError("Customer phone number is missing.");
      return;
    }

    // Save the invoice PDF first.
    const pdfResult = await window.billingAPI.exportPdf({
      html: await getInvoiceHtml(bill),
      fileName: bill.billNumber,
    });

    if (pdfResult.canceled) {
      return;
    }

    const shopProfile = await window.shopProfileAPI.get();
    const shopName = shopProfile?.shopName || "Ganesh Optician";

    // Prepare the WhatsApp message.
    const message = `Hello ${bill.customer.name},

Please find your bill details from ${shopName}.

Bill No: ${bill.billNumber}
Date: ${formatDate(bill.billDate)}
Total Amount: ${formatCurrency(bill.totalAmount)}
Amount Paid: ${formatCurrency(bill.paidAmount)}
Balance Due: ${formatCurrency(bill.balanceAmount)}

Thank you for choosing ${shopName}.`;

    // Open WhatsApp with the message.
    await window.billingAPI.openWhatsApp({
      phone,
      message,
    });

    setSuccess(
      `WhatsApp opened. Attach your saved invoice PDF${pdfResult.filePath ? ` (${pdfResult.filePath})` : ""} and send it to the customer.`
    );
  } catch (err) {
    console.error("Failed to open WhatsApp:", err);

    setError(
      err instanceof Error
        ? err.message
        : "Unable to open WhatsApp."
    );
  } finally {
    setSaving(false);
  }
}
  function getPaymentStatusClass(status: string) {
    switch (status) {
      case "Paid":
        return "billing-status-paid";
      case "Partially Paid":
        return "billing-status-partial";
      default:
        return "billing-status-unpaid";
    }
  }

  if (loading) {
    return (
      <div className="billing-loading">
        <RefreshCw size={22} className="billing-spin" />
        <span>Loading billing information...</span>
      </div>
    );
  }

  return (
    <div className="billing-module">
      <div className="billing-heading">
        <div>
          <h2>Billing and Payments</h2>
          <p>Create customer bills and manage payment records.</p>
        </div>

        <button
          type="button"
          className="billing-refresh-btn"
          onClick={() => void loadBillingData()}
          disabled={saving}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="billing-message billing-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            ×
          </button>
        </div>
      )}

      {success && (
        <div className="billing-message billing-success" role="status">
          <CheckCircle2 size={18} />
          <span>{success}</span>
          <button type="button" onClick={() => setSuccess("")}>
            ×
          </button>
        </div>
      )}

      {/* BILLING SUMMARY */}

      <div className="billing-summary-grid">
        <div className="billing-summary-card">
          <div className="billing-summary-icon billing-icon-total">
            <Receipt size={21} />
          </div>
          <div>
            <span>Total Billed</span>
            <strong>{formatCurrency(totalBilled)}</strong>
          </div>
        </div>

        <div className="billing-summary-card">
          <div className="billing-summary-icon billing-icon-paid">
            <Wallet size={21} />
          </div>
          <div>
            <span>Total Received</span>
            <strong>{formatCurrency(totalPaid)}</strong>
          </div>
        </div>

        <div className="billing-summary-card">
          <div className="billing-summary-icon billing-icon-due">
            <Clock size={21} />
          </div>
          <div>
            <span>Outstanding</span>
            <strong>{formatCurrency(totalOutstanding)}</strong>
          </div>
        </div>
      </div>

      {/* CREATE BILL */}

      <div className="billing-section">
        <div className="billing-section-heading">
          <div>
            <h3>Unbilled Orders</h3>
            <p>
              Select one or more orders to create a combined customer bill.
            </p>
          </div>

          <button
            type="button"
            className="billing-primary-btn"
            onClick={() => {
              setShowCreateBill((previous) => !previous);
              setError("");
              setSuccess("");
            }}
            disabled={availableOrders.length === 0}
          >
            <Plus size={17} />
            {showCreateBill ? "Close Bill Form" : "Create Bill"}
          </button>
        </div>

        {availableOrders.length === 0 ? (
          <div className="billing-empty">
            <Receipt size={35} />
            <strong>No unbilled orders available</strong>
            <span>
              New eligible spectacle orders will appear here.
            </span>
          </div>
        ) : (
          <div className="billing-order-list">
            {availableOrders.map((order) => {
              const selected = selectedOrderIds.includes(order.id);

              return (
                <label
                  key={order.id}
                  className={`billing-order-row ${
                    selected ? "selected" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleOrder(order.id)}
                  />

                  <div className="billing-order-info">
                    <strong>{order.orderNumber}</strong>
                    <span>
                      {formatDate(order.orderDate)} · {order.status}
                    </span>
                  </div>

                  <div className="billing-order-amount">
                    <strong>{formatCurrency(order.totalAmount)}</strong>
                    <span>
                      Advance: {formatCurrency(order.advanceAmount)}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        )}

        {showCreateBill && availableOrders.length > 0 && (
          <div className="billing-create-panel">
            <h4>New Customer Bill</h4>

            <div className="billing-selection-info">
              {selectedOrders.length} order(s) selected
            </div>

            <div className="billing-calculation">
              <div>
                <span>Selected orders total</span>
                <strong>{formatCurrency(selectedSubtotal)}</strong>
              </div>

              <div className="billing-discount-field">
                <label htmlFor="billing-additional-discount">
                  Additional bill discount (₹)
                </label>
                <input
                  id="billing-additional-discount"
                  type="number"
                  min="0"
                  max={selectedSubtotal}
                  step="0.01"
                  value={additionalDiscount}
                  onChange={(event) =>
                    setAdditionalDiscount(event.target.value)
                  }
                />
              </div>

              <div>
                <span>GST</span>
                <strong>{formatCurrency(0)}</strong>
              </div>

              <div className="billing-calculation-total">
                <span>Final bill total</span>
                <strong>{formatCurrency(billTotal)}</strong>
              </div>

              <div>
                <span>Existing advances carried forward</span>
                <strong>{formatCurrency(selectedAdvances)}</strong>
              </div>

              <div className="billing-calculation-balance">
                <span>Remaining balance</span>
                <strong>{formatCurrency(selectedBalance)}</strong>
              </div>
            </div>

            <label className="billing-notes-field">
              Bill notes (optional)
              <textarea
                rows={3}
                value={billNotes}
                onChange={(event) => setBillNotes(event.target.value)}
                placeholder="Add any notes for this bill..."
              />
            </label>

            <div className="billing-form-actions">
              <button
                type="button"
                className="billing-secondary-btn"
                onClick={resetBillForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="billing-primary-btn"
                onClick={() => void handleCreateBill()}
                disabled={
                  saving ||
                  selectedOrders.length === 0 ||
                  discountValue > selectedSubtotal ||
                  selectedAdvances > billTotal
                }
              >
                <Receipt size={17} />
                {saving ? "Creating..." : "Generate Bill"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* BILL HISTORY */}

      <div className="billing-section">
        <div className="billing-section-heading">
          <div>
            <h3>Bill History</h3>
            <p>Previously generated bills and their payment details.</p>
          </div>

          <span className="billing-count">
            {bills.length} bill(s)
          </span>
        </div>

        {bills.length === 0 ? (
          <div className="billing-empty">
            <Receipt size={35} />
            <strong>No bills created yet</strong>
            <span>
              Create a bill from the customer's unbilled orders.
            </span>
          </div>
        ) : (
          <div className="billing-history-list">
            {bills.map((bill) => {
              const expanded = expandedBillId === bill.id;
             

              return (
                <div className="billing-history-card" key={bill.id}>
                  <div className="billing-history-main">
                    <div className="billing-history-number">
                      <div className="billing-history-icon">
                        <Receipt size={20} />
                      </div>

                      <div>
                        <strong>{bill.billNumber}</strong>
                        <span>
                          <CalendarDays size={13} />
                          {formatDate(bill.billDate)}
                        </span>
                      </div>
                    </div>

                    <div className="billing-history-amount">
                      <strong>{formatCurrency(bill.totalAmount)}</strong>
                      <span
                        className={`billing-status ${getPaymentStatusClass(
                          bill.paymentStatus
                        )}`}
                      >
                        {bill.paymentStatus}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="billing-expand-btn"
                      onClick={() =>
                        setExpandedBillId(expanded ? null : bill.id)
                      }
                      aria-label={expanded ? "Collapse bill" : "Expand bill"}
                    >
                      {expanded ? (
                        <ChevronUp size={19} />
                      ) : (
                        <ChevronDown size={19} />
                      )}
                    </button>
                  </div>

                  <div className="billing-history-balance">
                    <div>
                      <span>Paid</span>
                      <strong>{formatCurrency(bill.paidAmount)}</strong>
                    </div>

                    <div>
                      <span>Balance</span>
                      <strong>{formatCurrency(bill.balanceAmount)}</strong>
                    </div>
                  </div>

                  {expanded && (
                    <div className="billing-expanded-content">
                      <div className="billing-invoice-actions">
  <button
    type="button"
    className="billing-secondary-btn"
    onClick={() => handlePrintBill(bill)}
    disabled={saving}
  >
    <Receipt size={16} />
    Print Bill
  </button>
<button
  type="button"
  className="billing-secondary-btn"
  onClick={() => void handleSendWhatsAppBill(bill)}
  disabled={saving}
>
  <MessageCircle size={16} />
  {saving ? "Opening WhatsApp..." : "WhatsApp Bill"}
</button>

  <button
    type="button"
    className="billing-primary-btn"
    onClick={() => void handleDownloadPdf(bill)}
    disabled={saving}
  >
    <Receipt size={16} />
    {saving ? "Preparing PDF..." : "Download PDF"}
  </button>
</div>
                      <h4>Orders included</h4>

                      <div className="billing-included-orders">
                        {bill.orders.map((billOrder) => (
                          <div key={billOrder.id}>
                            <span>{billOrder.orderNumberSnapshot}</span>
                            <strong>
                              {formatCurrency(
                                billOrder.orderTotalAmount
                              )}
                            </strong>
                          </div>
                        ))}
                      </div>

                      <div className="billing-expanded-totals">
                        <div>
                          <span>Orders total</span>
                          <strong>{formatCurrency(bill.subtotal)}</strong>
                        </div>

                        <div>
                          <span>Additional discount</span>
                          <strong>
                            -{formatCurrency(bill.additionalDiscount)}
                          </strong>
                        </div>

                        <div>
                          <span>GST</span>
                          <strong>{formatCurrency(bill.gstAmount)}</strong>
                        </div>

                        <div className="billing-expanded-final">
                          <span>Bill total</span>
                          <strong>
                            {formatCurrency(bill.totalAmount)}
                          </strong>
                        </div>
                      </div>

                      <h4>Payment history</h4>

                      {bill.payments.length === 0 ? (
                        <p className="billing-no-payments">
                          No payments recorded.
                        </p>
                      ) : (
                        <div className="billing-payment-list">
                          {bill.payments.map((payment) => (
                            <div key={payment.id}>
                              <div>
                                <strong>
                                  {formatCurrency(payment.amount)}
                                </strong>
                                <span>
                                  {payment.paymentMethod} ·{" "}
                                  {formatDate(payment.paymentDate)}
                                </span>
                              </div>

                              {payment.transactionReference && (
                                <small>
                                  Ref: {payment.transactionReference}
                                </small>
                              )}

                              {payment.notes && (
                                <small>{payment.notes}</small>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {bill.balanceAmount > 0 && (
                        <button
                          type="button"
                          className="billing-primary-btn billing-add-payment-btn"
                          onClick={() => openPaymentForm(bill.id)}
                        >
                          <Plus size={16} />
                          Record Payment
                        </button>
                      )}

                      
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* BILLING INFORMATION */}

      <div className="billing-information">
        <AlertCircle size={17} />
        <p>
          GST is currently disabled. Existing order totals and advances are
          carried forward into the bill. Additional bill discounts are applied
          only once.
        </p>
      </div>
            {paymentBill && (
        <div className="billing-modal-overlay">
          <div
            className="billing-payment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
          >
            <div className="billing-modal-header">
              <div>
                <h3 id="payment-modal-title">Record Payment</h3>
                <p>
                  Bill No: {paymentBill.billNumber}
                </p>
              </div>

              <button
                type="button"
                className="billing-modal-close"
                onClick={closePaymentForm}
                disabled={saving}
                aria-label="Close payment popup"
              >
                ×
              </button>
            </div>

            <div className="billing-modal-balance">
              <span>Remaining Balance</span>
              <strong>
                {formatCurrency(paymentBill.balanceAmount)}
              </strong>
            </div>

            <div className="billing-payment-modal-fields">
              <label>
                Payment Amount (₹)
                <input
                  type="number"
                  min="0.01"
                  max={paymentBill.balanceAmount}
                  step="0.01"
                  value={paymentAmount}
                  onChange={(event) =>
                    setPaymentAmount(event.target.value)
                  }
                  placeholder="Enter payment amount"
                  autoFocus
                />
              </label>

              <label>
                Payment Method
                <select
                  value={paymentMethod}
                  onChange={(event) =>
                    setPaymentMethod(
                      event.target.value as PaymentMethod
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

              <label>
                Transaction Reference (optional)
                <input
                  type="text"
                  value={paymentReference}
                  onChange={(event) =>
                    setPaymentReference(event.target.value)
                  }
                  placeholder="UPI ID / transaction number"
                />
              </label>

              <label>
                Notes (optional)
                <textarea
                  rows={3}
                  value={paymentNotes}
                  onChange={(event) =>
                    setPaymentNotes(event.target.value)
                  }
                  placeholder="Enter payment notes..."
                />
              </label>
            </div>

            <div className="billing-modal-actions">
              <button
                type="button"
                className="billing-secondary-btn"
                onClick={closePaymentForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="billing-primary-btn"
                onClick={() => void handleAddPayment(paymentBill)}
                disabled={saving}
              >
                <CheckCircle2 size={17} />
                {saving ? "Saving..." : "Save Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Billing;
