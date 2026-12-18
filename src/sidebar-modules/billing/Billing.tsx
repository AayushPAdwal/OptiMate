
import { useEffect, useMemo, useState } from "react";
import {
  Receipt,
  RefreshCw,
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Plus,
  UserRound,
  CalendarDays,
  X,
  MessageCircle,
} from "lucide-react";

import "./Billing.css";

type Bill = Awaited<
  ReturnType<typeof window.billingAPI.getAll>
>[number];

type ShopProfile = NonNullable<
  Awaited<ReturnType<typeof window.shopProfileAPI.get>>
>;

type PaymentMethod = "Cash" | "UPI" | "Card" | "Bank Transfer" | "Other";

type BillingProps = {
  onOpenCustomer: (customerId: string) => void;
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
function Billing({ onOpenCustomer }: BillingProps) {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [expandedBillId, setExpandedBillId] = useState<string | null>(null);
  const [paymentBillId, setPaymentBillId] = useState<string | null>(null);

  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Cash");
  const [paymentReference, setPaymentReference] = useState("");
  const [paymentNotes, setPaymentNotes] = useState("");

  async function loadBills() {
    try {
      setLoading(true);
      setError("");

      const result = await window.billingAPI.getAll();
      setBills(result);
    } catch (err) {
      console.error("Failed to load all bills:", err);
      setError(
        err instanceof Error ? err.message : "Unable to load bills."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadBills();
  }, []);

  const totalBilled = useMemo(
    () => bills.reduce((sum, bill) => sum + bill.totalAmount, 0),
    [bills]
  );

  const totalReceived = useMemo(
    () => bills.reduce((sum, bill) => sum + bill.paidAmount, 0),
    [bills]
  );

  const totalOutstanding = useMemo(
    () => bills.reduce((sum, bill) => sum + bill.balanceAmount, 0),
    [bills]
  );

  const paidCount = bills.filter(
    (bill) => bill.paymentStatus === "Paid"
  ).length;

  const partialCount = bills.filter(
    (bill) => bill.paymentStatus === "Partially Paid"
  ).length;

  const unpaidCount = bills.filter(
    (bill) => bill.paymentStatus === "Unpaid"
  ).length;

  const filteredBills = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bills.filter((bill) => {
      const matchesSearch =
        !query ||
        bill.billNumber.toLowerCase().includes(query) ||
        bill.customer.name.toLowerCase().includes(query) ||
        bill.customer.phone.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        bill.paymentStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bills, search, statusFilter]);

  const paymentBill =
    bills.find((bill) => bill.id === paymentBillId) ?? null;

  function getStatusClass(status: string) {
    switch (status) {
      case "Paid":
        return "all-billing-status-paid";
      case "Partially Paid":
        return "all-billing-status-partial";
      default:
        return "all-billing-status-unpaid";
    }
  }

  function openPaymentForm(bill: Bill) {
    setPaymentBillId(bill.id);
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

  async function handleAddPayment() {
    if (!paymentBill) return;

    const amount = Number(paymentAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter a valid payment amount.");
      return;
    }

    if (amount > paymentBill.balanceAmount) {
      setError(
        `Payment cannot exceed the outstanding balance of ${formatCurrency(
          paymentBill.balanceAmount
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
        billId: paymentBill.id,
        amount,
        paymentMethod,
        transactionReference: paymentReference.trim() || null,
        notes: paymentNotes.trim() || null,
      });

      closePaymentForm();
      await loadBills();

      setSuccess("Payment recorded successfully.");
    } catch (err) {
      console.error("Failed to record bill payment:", err);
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

    if (result.canceled) return;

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

    // Generate and save the invoice PDF first.
    const pdfResult = await window.billingAPI.exportPdf({
      html: await getInvoiceHtml(bill),
      fileName: bill.billNumber,
    });

    if (pdfResult.canceled) return;

    const shopProfile = await window.shopProfileAPI.get();
    const shopName = shopProfile?.shopName || "Ganesh Optician";

    const message = `Hello ${bill.customer.name},

Please find your bill details from ${shopName}.

Bill No: ${bill.billNumber}
Date: ${formatDate(bill.billDate)}
Total Amount: ${formatCurrency(bill.totalAmount)}
Amount Paid: ${formatCurrency(bill.paidAmount)}
Balance Due: ${formatCurrency(bill.balanceAmount)}

Thank you for choosing ${shopName}.`;

    await window.billingAPI.openWhatsApp({
      phone,
      message,
    });

    setSuccess(
      `WhatsApp opened. Attach your saved invoice PDF${
        pdfResult.filePath ? ` (${pdfResult.filePath})` : ""
      } and send it to the customer.`
    );
  } catch (err) {
    console.error("Failed to open WhatsApp:", err);
    setError(
      err instanceof Error ? err.message : "Unable to open WhatsApp."
    );
  } finally {
    setSaving(false);
  }
}


  if (loading) {
    return (
      <div className="all-billing-loading">
        <RefreshCw size={22} className="all-billing-spin" />
        <span>Loading all customer bills...</span>
      </div>
    );
  }

  return (
    <section className="all-billing">
      <div className="all-billing-heading">
        <div>
          <h1>Billing Management</h1>
          <p>View customer bills, record payments and track outstanding balances.</p>
        </div>

        <button
          type="button"
          className="all-billing-refresh"
          onClick={() => void loadBills()}
          disabled={saving}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="all-billing-message all-billing-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="all-billing-message all-billing-success" role="status">
          <CheckCircle2 size={18} />
          <span>{success}</span>
          <button type="button" onClick={() => setSuccess("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <div className="all-billing-summary">
        <div className="all-billing-summary-card">
          <div className="all-billing-summary-icon total">
            <Receipt size={21} />
          </div>
          <div>
            <span>Total Billed</span>
            <strong>{formatCurrency(totalBilled)}</strong>
            <small>{bills.length} bills generated</small>
          </div>
        </div>

        <div className="all-billing-summary-card">
          <div className="all-billing-summary-icon received">
            <Wallet size={21} />
          </div>
          <div>
            <span>Total Received</span>
            <strong>{formatCurrency(totalReceived)}</strong>
            <small>{paidCount} fully paid bills</small>
          </div>
        </div>

        <div className="all-billing-summary-card">
          <div className="all-billing-summary-icon outstanding">
            <Clock size={21} />
          </div>
          <div>
            <span>Outstanding Balance</span>
            <strong>{formatCurrency(totalOutstanding)}</strong>
            <small>{partialCount + unpaidCount} bills with due amount</small>
          </div>
        </div>
      </div>

      <div className="all-billing-section">
        <div className="all-billing-section-heading">
          <div>
            <h2>Customer Bills</h2>
            <p>Search and manage bills across all customers.</p>
          </div>

          <span className="all-billing-count">
            {filteredBills.length} of {bills.length} bills
          </span>
        </div>

        <div className="all-billing-toolbar">
          <div className="all-billing-search">
            <Search size={18} />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search bill number, customer or phone..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter bills by payment status"
          >
            <option value="All">All payment statuses</option>
            <option value="Paid">Paid</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Unpaid">Unpaid</option>
          </select>
        </div>

        <div className="all-billing-status-summary">
          <button
            type="button"
            className={statusFilter === "All" ? "selected" : ""}
            onClick={() => setStatusFilter("All")}
          >
            All <strong>{bills.length}</strong>
          </button>
          <button
            type="button"
            className={statusFilter === "Paid" ? "selected" : ""}
            onClick={() => setStatusFilter("Paid")}
          >
            Paid <strong>{paidCount}</strong>
          </button>
          <button
            type="button"
            className={statusFilter === "Partially Paid" ? "selected" : ""}
            onClick={() => setStatusFilter("Partially Paid")}
          >
            Partially Paid <strong>{partialCount}</strong>
          </button>
          <button
            type="button"
            className={statusFilter === "Unpaid" ? "selected" : ""}
            onClick={() => setStatusFilter("Unpaid")}
          >
            Unpaid <strong>{unpaidCount}</strong>
          </button>
        </div>

        {filteredBills.length === 0 ? (
          <div className="all-billing-empty">
            <Receipt size={38} />
            <strong>
              {bills.length === 0 ? "No bills created yet" : "No matching bills"}
            </strong>
            <span>
              {bills.length === 0
                ? "Bills created from customer profiles will appear here."
                : "Try changing your search or payment status filter."}
            </span>
          </div>
        ) : (
          <div className="all-billing-list">
            {filteredBills.map((bill) => {
              const expanded = expandedBillId === bill.id;

              return (
                <article className="all-billing-card" key={bill.id}>
                  <div className="all-billing-card-main">
                    <div className="all-billing-bill-info">
                      <div className="all-billing-bill-icon">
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

                    <div className="all-billing-customer">
                      <strong>{bill.customer.name}</strong>
                      <span>{bill.customer.phone}</span>
                    </div>

                    <div className="all-billing-total">
                      <strong>{formatCurrency(bill.totalAmount)}</strong>
                      <span
                        className={`all-billing-status ${getStatusClass(
                          bill.paymentStatus
                        )}`}
                      >
                        {bill.paymentStatus}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="all-billing-expand"
                      onClick={() =>
                        setExpandedBillId(expanded ? null : bill.id)
                      }
                      aria-label={expanded ? "Collapse bill" : "View bill details"}
                    >
                      {expanded ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </button>
                  </div>

                  <div className="all-billing-card-balance">
                    <div>
                      <span>Amount paid</span>
                      <strong>{formatCurrency(bill.paidAmount)}</strong>
                    </div>
                    <div>
                      <span>Balance due</span>
                      <strong>{formatCurrency(bill.balanceAmount)}</strong>
                    </div>
                    <div>
                      <span>Orders</span>
                      <strong>{bill.orders.length}</strong>
                    </div>
                  </div>

                  {expanded && (
                    <div className="all-billing-details">

<div className="all-billing-detail-actions">
  <button
    type="button"
    className="all-billing-secondary-btn"
    onClick={() => void handlePrintBill(bill)}
    disabled={saving}
  >
    <Receipt size={16} />
    Print Bill
  </button>

  <button
    type="button"
    className="all-billing-secondary-btn"
    onClick={() => void handleSendWhatsAppBill(bill)}
    disabled={saving}
  >
    <MessageCircle size={16} />
    WhatsApp Bill
  </button>

  <button
    type="button"
    className="all-billing-primary-btn"
    onClick={() => void handleDownloadPdf(bill)}
    disabled={saving}
  >
    <Receipt size={16} />
    Download PDF
  </button>
</div>

                      <div className="all-billing-detail-actions">
                        <button
                          type="button"
                          className="all-billing-secondary-btn"
                          onClick={() => onOpenCustomer(bill.customerId)}
                        >
                          <UserRound size={16} />
                          Open Customer Profile
                        </button>

                        {bill.balanceAmount > 0 && bill.status !== "Cancelled" && (
                          <button
                            type="button"
                            className="all-billing-primary-btn"
                            onClick={() => openPaymentForm(bill)}
                          >
                            <Plus size={16} />
                            Record Payment
                          </button>
                        )}
                      </div>

                      <h3>Bill Information</h3>

                      <div className="all-billing-info-grid">
                        <div>
                          <span>Customer</span>
                          <strong>{bill.customer.name}</strong>
                        </div>
                        <div>
                          <span>Phone</span>
                          <strong>{bill.customer.phone}</strong>
                        </div>
                        <div>
                          <span>Email</span>
                          <strong>{bill.customer.email || "—"}</strong>
                        </div>
                        <div>
                          <span>Address</span>
                          <strong>{bill.customer.address || "—"}</strong>
                        </div>
                      </div>

                      <h3>Orders Included</h3>

                      <div className="all-billing-orders">
                        {bill.orders.map((billOrder) => (
                          <div key={billOrder.id}>
                            <div>
                              <strong>{billOrder.orderNumberSnapshot}</strong>
                              <span>
                                {formatDate(billOrder.order.orderDate)} ·{" "}
                                {billOrder.order.status}
                              </span>
                            </div>
                            <strong>
                              {formatCurrency(billOrder.orderTotalAmount)}
                            </strong>
                          </div>
                        ))}
                      </div>

                      <div className="all-billing-totals">
                        <div>
                          <span>Subtotal</span>
                          <strong>{formatCurrency(bill.subtotal)}</strong>
                        </div>
                        <div>
                          <span>Order discounts</span>
                          <strong>-{formatCurrency(bill.orderDiscount)}</strong>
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
                        <div className="final">
                          <span>Bill total</span>
                          <strong>{formatCurrency(bill.totalAmount)}</strong>
                        </div>
                        <div>
                          <span>Amount received</span>
                          <strong>{formatCurrency(bill.paidAmount)}</strong>
                        </div>
                        <div className="balance">
                          <span>Outstanding balance</span>
                          <strong>{formatCurrency(bill.balanceAmount)}</strong>
                        </div>
                      </div>

                      <h3>Payment History</h3>

                      {bill.payments.length === 0 ? (
                        <p className="all-billing-no-payments">
                          No payments recorded.
                        </p>
                      ) : (
                        <div className="all-billing-payments">
                          {bill.payments.map((payment) => (
                            <div key={payment.id}>
                              <div>
                                <strong>{formatCurrency(payment.amount)}</strong>
                                <span>
                                  {payment.paymentMethod} ·{" "}
                                  {formatDate(payment.paymentDate)}
                                </span>
                              </div>
                              <div className="all-billing-payment-extra">
                                {payment.transactionReference && (
                                  <small>Ref: {payment.transactionReference}</small>
                                )}
                                {payment.notes && <small>{payment.notes}</small>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {bill.notes && (
                        <p className="all-billing-notes">
                          <strong>Bill notes:</strong> {bill.notes}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {paymentBill && (
        <div className="all-billing-modal-overlay">
          <div
            className="all-billing-payment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-billing-payment-title"
          >
            <div className="all-billing-modal-header">
              <div>
                <h2 id="all-billing-payment-title">Record Payment</h2>
                <p>{paymentBill.billNumber}</p>
              </div>

              <button
                type="button"
                onClick={closePaymentForm}
                disabled={saving}
                aria-label="Close payment form"
              >
                <X size={20} />
              </button>
            </div>

            <div className="all-billing-modal-balance">
              <span>Remaining Balance</span>
              <strong>{formatCurrency(paymentBill.balanceAmount)}</strong>
            </div>

            <label>
              Payment Amount (₹)
              <input
                type="number"
                min="0.01"
                max={paymentBill.balanceAmount}
                step="0.01"
                value={paymentAmount}
                onChange={(event) => setPaymentAmount(event.target.value)}
                placeholder="Enter payment amount"
                autoFocus
              />
            </label>

            <label>
              Payment Method
              <select
                value={paymentMethod}
                onChange={(event) =>
                  setPaymentMethod(event.target.value as PaymentMethod)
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
                onChange={(event) => setPaymentReference(event.target.value)}
                placeholder="UPI ID / transaction number"
              />
            </label>

            <label>
              Notes (optional)
              <textarea
                rows={3}
                value={paymentNotes}
                onChange={(event) => setPaymentNotes(event.target.value)}
                placeholder="Enter payment notes..."
              />
            </label>

            <div className="all-billing-modal-actions">
              <button
                type="button"
                className="all-billing-secondary-btn"
                onClick={closePaymentForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="all-billing-primary-btn"
                onClick={() => void handleAddPayment()}
                disabled={saving}
              >
                <CheckCircle2 size={17} />
                {saving ? "Saving..." : "Save Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Billing;
