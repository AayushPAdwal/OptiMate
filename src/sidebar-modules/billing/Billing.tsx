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

type InvoiceSettings = Awaited<
  ReturnType<typeof window.invoiceSettingsAPI.get>
>;

type InvoicePageSize = "A4" | "A5";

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
  shopProfile: ShopProfile | null,
  settings: InvoiceSettings,
  pageSize: InvoicePageSize = "A4"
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
      )}" alt="Ganesh Optician Logo" />`
    : "";

  const orderRows = bill.orders
    .map((billOrder) => {
      const items = billOrder.order.items
        .map((item) => {
          const frameDescription = [
            item.frameType, 
            item.frameBrand,
            item.frameModel,
            item.frameColor,
            item.frameSize ? `Size ${item.frameSize}` : null,
          ].filter(Boolean).join(" ");

          const lensDescription = [
            item.lensBrand,
            item.lensType,
            item.lensCoating,
          ].filter(Boolean).join(" ");

          const frameRow = frameDescription
            ? `<tr>
                <td>Frame</td>
                <td>${escapeHtml(frameDescription)}</td>
                <td class="center">${item.quantity}</td>
                <td class="amount">${formatCurrency(item.frameUnitPrice)}</td>
                <td class="amount">${formatCurrency(item.frameTotal)}</td>
              </tr>`
            : "";

          const lensRow = lensDescription
            ? `<tr>
                <td>Lens</td>
                <td>${escapeHtml(lensDescription)}</td>
                <td class="center">${item.quantity}</td>
                <td class="amount">${formatCurrency(item.lensUnitPrice)}</td>
                <td class="amount">${formatCurrency(item.lensTotal)}</td>
              </tr>`
            : "";

          return frameRow + lensRow;
        })
        .join("");

      return `
        <tr class="order-heading">
          <td colspan="5">
            Order: ${escapeHtml(billOrder.orderNumberSnapshot)}
          </td>
        </tr>
        ${items}
      `;
    })
    .join("");

      // PRESCRIPTION DETAILS FOR EACH ORDER
  const prescriptionHtml = bill.orders
    .map((billOrder) => {
      const prescriptionItems = billOrder.order.items.filter((item) =>
        [
          item.sphRight,
          item.cylRight,
          item.axisRight,
          item.addRight,
          item.visionRight,
          item.sphLeft,
          item.cylLeft,
          item.axisLeft,
          item.addLeft,
          item.visionLeft,
          item.pdDistance,
          item.pdNear,
        ].some((value) => value !== null && value !== undefined)
      );

      if (prescriptionItems.length === 0) return "";

      return prescriptionItems
        .map((item, index) => `
          <div class="prescription-block">
            <p class="prescription-order">
              
              ${prescriptionItems.length > 1 ? ` · Item ${index + 1}` : ""}
            </p>

            <table class="prescription-table">
              <thead>
                <tr>
                  <th>Eye</th>
                  <th>SPH</th>
                  <th>CYL</th>
                  <th>AXIS</th>
                  <th>ADD</th>
                  <th>Vision</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Right (OD)</strong></td>
                  <td>${item.sphRight ?? "—"}</td>
                  <td>${item.cylRight ?? "—"}</td>
                  <td>${item.axisRight ?? "—"}</td>
                  <td>${item.addRight ?? "—"}</td>
                  <td>${escapeHtml(item.visionRight || "—")}</td>
                </tr>
                <tr>
                  <td><strong>Left (OS)</strong></td>
                  <td>${item.sphLeft ?? "—"}</td>
                  <td>${item.cylLeft ?? "—"}</td>
                  <td>${item.axisLeft ?? "—"}</td>
                  <td>${item.addLeft ?? "—"}</td>
                  <td>${escapeHtml(item.visionLeft || "—")}</td>
                </tr>
              </tbody>
            </table>

            <p class="prescription-pd">
              <strong>PD Distance:</strong> ${item.pdDistance ?? "—"} mm
              &nbsp;&nbsp;
              <strong>PD Near:</strong> ${item.pdNear ?? "—"} mm
            </p>
          </div>
        `)
        .join("");
    })
    .join("");

  const prescriptionSectionHtml =
    settings.showPrescriptionPrint && prescriptionHtml
      ? `
          ${prescriptionHtml}
        `
      : "";

  const paymentRows = bill.payments.length
    ? bill.payments.map((payment) => `
        <tr>
          <td>${formatDate(payment.paymentDate)}</td>
          <td>${escapeHtml(payment.paymentMethod)}</td>
          <td>${escapeHtml(payment.transactionReference || "—")}</td>
          <td class="amount">${formatCurrency(payment.amount)}</td>
        </tr>
      `).join("")
    : `<tr><td colspan="4" class="center">No payments recorded.</td></tr>`;

      const formatSettingsText = (value: string) =>
    escapeHtml(value).replace(/\r?\n/g, "<br>");

  const paymentHistoryHtml = settings.showPaymentHistory
    ? `
      <h2 class="section-title">Payment History</h2>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Payment Method</th>
            <th>Transaction Reference</th>
            <th class="amount">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${paymentRows}
        </tbody>
      </table>
    `
    : "";

  const termsHtml = settings.termsAndConditions.trim()
    ? `
      <section class="invoice-extra-section">
        <h2 class="section-title">Terms &amp; Conditions</h2>
        <p>${formatSettingsText(settings.termsAndConditions)}</p>
      </section>
    `
    : "";

  const paymentInstructionsHtml = settings.paymentInstructions.trim()
    ? `
      <section class="invoice-extra-section">
        <h2 class="section-title">Payment Instructions</h2>
        <p>${formatSettingsText(settings.paymentInstructions)}</p>
      </section>
    `
    : "";

  const footerMessage = settings.footerText.trim()
    ? formatSettingsText(settings.footerText)
    : "";

  const shopAddressHtml = shopAddress
  ? `<p>${escapeHtml(shopAddress)}</p>`
  : "";

const shopOtherContactHtml = `
  ${mobileNumbers ? `<p><strong>Mobile:</strong> ${escapeHtml(mobileNumbers)}</p>` : ""}
  ${whatsappNumbers ? `<p><strong>WhatsApp:</strong> ${escapeHtml(whatsappNumbers)}</p>` : ""}
  ${shopProfile?.email ? `<p><strong>Email:</strong> ${escapeHtml(shopProfile.email)}</p>` : ""}
  ${shopProfile?.gstin ? `<p><strong>GSTIN:</strong> ${escapeHtml(shopProfile.gstin)}</p>` : ""}
`;

  const totalsRows = `
    <tr>
      <td>Subtotal</td>
      <td>${formatCurrency(bill.subtotal)}</td>
    </tr>

    ${
      bill.orderDiscount > 0
        ? `<tr>
            <td>Order Discounts</td>
            <td>-${formatCurrency(bill.orderDiscount)}</td>
          </tr>`
        : ""
    }

    ${
      bill.additionalDiscount > 0
        ? `<tr>
            <td>Additional Discount</td>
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
  `;

    const paidAmount = Number(bill.paidAmount || 0);
  const balanceAmount = Number(bill.balanceAmount || 0);
  const totalAmount = Number(bill.totalAmount || 0);

  const displayPaymentStatus =
    totalAmount > 0 && (balanceAmount <= 0.01 || paidAmount >= totalAmount - 0.01)
      ? "Paid"
      : paidAmount > 0
        ? "Partially Paid"
        : "Unpaid";

  const paymentStatusStyle =
    displayPaymentStatus === "Paid"
      ? "color: #188038; background-color: #e6f4ea;"
      : displayPaymentStatus === "Partially Paid"
        ? "color: #9a6700; background-color: #fff4ce;"
        : "color: #c5221f; background-color: #fce8e6;";

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(bill.billNumber)}</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #252525;
          font-size: 12px;
          line-height: 1.5;
          background: #fff;
        }

        .invoice-page {
          width: 100%;
          max-width: 190mm;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

    

   /* SHOP HEADER */

.shop-header {
  display: grid;
  grid-template-columns: 145px minmax(0, 1fr) 195px;
  align-items: center;
  gap: 8px;
  padding: 5px 3px 9px;
  border-bottom: 2px solid #222;
  min-height: 120px;
}

.shop-logo-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.shop-logo {
  width: 145px;
  height: 110px;
  object-fit: contain;
  object-position: left center;
  display: block;
}

.shop-identity {
  text-align: center;
  min-width: 0;
}

.shop-name {
  margin: 0;
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  line-height: 1.15;
   color: #c62828;
}

.shop-address {
  margin-top: 5px;
  font-size: 10px;
  line-height: 1.4;
  color: #444;
  text-align: center;
  overflow-wrap: anywhere;
}

.shop-address p {
  margin: 0;
}

.cash-memo-title {
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #222;
  text-align: center;
  margin-top: 3px;
  margin-bottom: 4px;
}

.shop-contact {
  min-width: 0;
  text-align: right;
  align-self: center;
  font-size: 10px;
  line-height: 1.45;
  color: #444;
  overflow-wrap: anywhere;
}

.shop-contact p {
  margin: 1px 0;
}
        /* INVOICE TITLE */

        .invoice-title-section {
          text-align: center;
          padding: 10px 0 8px;
        }

        .invoice-title {
          display: inline-block;
          margin: 0;
          padding: 5px 32px;
          font-size: 20px;
          letter-spacing: 3px;
          font-weight: 800;
          border-top: 1px solid #333;
          border-bottom: 1px solid #333;
        }

        .invoice-meta {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: 8px;
          font-size: 11.5px;
        }

        .invoice-meta div {
          flex: 1;
          padding: 8px 12px;
          background: #f6f6f6;
          border: 1px solid #e4e4e4;
          border-radius: 4px;
          text-align: center;
        }

        /* CUSTOMER INFORMATION */

        .customer-section {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 15px;
          margin: 8px 0 10px;
        }

        .info-box {
          border: 1px solid #ddd;
          border-radius: 5px;
          padding: 7px 10px;
          min-width: 0;
        }

        .info-box h3 {
          margin: 0 0 7px;
          padding-bottom: 5px;
          border-bottom: 1px solid #e5e5e5;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .info-box p {
          margin: 3px 0;
          overflow-wrap: anywhere;
        }

        /* SECTION HEADINGS */

        .section-title {
          font-size: 14px;
          margin: 9px 0 5px;
          font-weight: 700;
          color: #222;
        }

        /* TABLES */

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 7px;
          font-size: 11.5px;
        }

        thead {
          display: table-header-group;
        }

        tr {
          page-break-inside: avoid;
        }

        th {
          background: #eeeeee;
          font-weight: 700;
          color: #222;
        }

        th, td {
          border: 1px solid #d8d8d8;
          padding: 5px 6px;
          text-align: left;
          vertical-align: middle;
        }

        .center {
          text-align: center;
        }

        .amount {
          text-align: right;
          white-space: nowrap;
        }

        .order-heading td {
          background: #f5f5f5;
          font-weight: 700;
          color: #333;
        }

        /* TOTALS */

        .totals-wrapper {
          display: flex;
          justify-content: flex-end;
          margin-top: 8px;
        }

        .totals {
          width: 310px;
          margin: 0;
        }

        .totals td {
          border: none;
          padding: 5px 8px;
        }

        .totals td:last-child {
          text-align: right;
          white-space: nowrap;
        }

        .grand-total td {
          border-top: 2px solid #333;
          border-bottom: 1px solid #ddd;
          padding-top: 9px;
          padding-bottom: 9px;
          font-size: 14px;
          font-weight: 800;
        }

        .balance td {
          font-weight: 800;
          font-size: 13px;
          color: #222;
          border-top: 1px solid #ddd;
        }

        /* NOTES */

        .invoice-notes {
          margin-top: 15px;
          padding: 9px 12px;
          background: #f7f7f7;
          border-left: 3px solid #777;
        }

        /* FOOTER */

        .invoice-footer {
          margin-top: 15px;
          padding: 8px 10px 3px;
          text-align: center;
          border-top: 2px solid #333;
          color: #555;
        }

        .footer-shop-name {
          margin: 5px 0 2px;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #222;
          text-transform: uppercase;
        }

        .footer-thanks {
          margin: 3px 0;
          font-size: 12px;
          font-weight: 600;
          color: #c62828;
        }

        .footer-message {
          margin: 3px 0;
          font-size: 10px;
          
          @page
        }

                .invoice-extra-section {
          margin-top: 14px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .invoice-extra-section p {
          margin: 4px 0;
        }

        @page {
          size: A4;
          margin: 1mm 10mm;
        }

        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }

          .invoice-page {
            max-width: none;
          }

          .invoice-footer {
            break-inside: avoid;
          }
        }


${pageSize === "A5" ? `
        /* A5 BILL-BOOK PRINT LAYOUT */

        @page {
          size: A5 portrait;
          margin: 1mm;
        }

        body {
          font-size: 10px;
          line-height: 1.4;
        }

        .invoice-page {
  min-height: 0;
  max-width: 138mm;
  width: 100%;
}

        main {
          flex: 1;
        }

        /* SHOP HEADER */

        .shop-header {
          grid-template-columns: 90px minmax(0, 1fr) 130px;
          min-height: 82px;
          gap: 5px;
          padding: 4px 0 7px;
        }

        .shop-logo {
          width: 90px;
          height: 80px;
        }

        .shop-name {
          font-size: 25px;
          letter-spacing: 0.3px;
          color: #c62828;
        }

        .shop-address,
        .shop-contact {
          font-size: 8.5px;
          line-height: 1.4;
        }

        .cash-memo-title {
  font-size: 14px;
  letter-spacing: 1.5px;
}
        /* INVOICE TITLE */

        .invoice-title-section {
          padding: 8px 0 6px;
        }

        .invoice-title {
          font-size: 17px;
          padding: 4px 22px;
          letter-spacing: 2px;
        }

        .invoice-meta {
          font-size: 9.5px;
          gap: 7px;
          margin-top: 6px;
        }

        .invoice-meta div {
          padding: 6px;
        }

        /* CUSTOMER INFORMATION */

        .customer-section {
          gap: 8px;
          margin: 7px 0 8px;
        }

        .info-box {
          padding: 6px 7px;
        }

        .info-box h3 {
          font-size: 10px;
          margin-bottom: 5px;
          padding-bottom: 4px;
        }

        .info-box p {
          font-size: 9px;
          margin: 3px 0;
        }

        /* SECTION HEADINGS */

        .section-title {
          font-size: 11.5px;
          margin: 8px 0 4px;
        }

        /* ITEM AND PAYMENT TABLES */

        table {
          font-size: 9px;
          margin-top: 5px;
        }

        th,
        td {
          padding: 4px 4px;
        }

        /* TOTALS */

        .totals-wrapper {
          margin-top: 7px;
        }

        .totals {
          width: 245px;
        }

        .totals td {
          padding: 4px 6px;
        }

        .grand-total td {
          font-size: 11.5px;
          padding-top: 6px;
          padding-bottom: 6px;
        }

        .balance td {
          font-size: 10px;
        }

        /* NOTES AND ADDITIONAL INFORMATION */

        .invoice-notes {
          margin-top: 9px;
          padding: 6px 7px;
        }

        .invoice-extra-section {
          margin-top: 9px;
          font-size: 9px;
          line-height: 1.5;
        }

        .invoice-extra-section p {
          margin: 4px 0;
        }

        /* FOOTER */

        .invoice-footer {
          margin-top: auto;
          padding: 8px 6px 5px;
        }

        .footer-shop-name {
          font-size: 12px;
          margin: 5px 0 3px;
        }

        .footer-thanks {
          font-size: 10px;
        }

        .footer-message {
          font-size: 8.5px;
        }
      ` : ""}
/* PRESCRIPTION DETAILS */

.prescription-block {
  margin-top: 8px;
  page-break-inside: avoid;
}

.prescription-order {
  margin: 5px 0;
  font-weight: 700;
  font-size: 11px;
}

.prescription-table {
  margin-top: 4px;
  text-align: center;
}

.prescription-table th,
.prescription-table td {
  text-align: center;
  padding: 6px;
}

.prescription-pd {
  margin: 5px 0;
  font-size: 10.5px;
}

      </style>
    </head>

    <body>
      <div class="invoice-page">

     <header class="shop-header">

  <div class="shop-logo-container">
    ${logoHtml}
  </div>

  <div class="shop-identity">
    <h1 class="shop-name">${escapeHtml(shopName)}</h1>

    <div class="shop-address">
      ${shopAddressHtml}

    </div>
  </div>

  <div class="shop-contact">
    ${shopOtherContactHtml}
  </div>

</header>

        <main>

        <div class="cash-memo-title">CASH MEMO</div>
                  <section class="invoice-title-section">
            

            <div class="invoice-meta">
              <div>
                <strong>Bill Number</strong><br />
                ${escapeHtml(bill.billNumber)}
              </div>

              <div>
                <strong>Date</strong><br />
                ${formatDate(bill.billDate)}
              </div>
            </div>
          </section>

          <section class="customer-section">
            <div class="info-box">
              <h3>Customer Details</h3>
              <p>Mr/Mrs <strong>${escapeHtml(customer.name)}</strong></p>
              <p>Mobile: ${escapeHtml(customer.phone || "—")}</p>
              ${customer.email ? `<p>Email: ${escapeHtml(customer.email)}</p>` : ""}
              ${customer.address ? `<p>Address: ${escapeHtml(customer.address)}</p>` : ""}
            </div>

            <div class="info-box">
  <h3>Bill Information</h3>
  <p>Orders: ${bill.orders.length}</p>
  ${bill.orders.map((billOrder) => `
    <p>
      Expected Delivery:
      ${billOrder.order.expectedDeliveryDate
        ? escapeHtml(formatDate(billOrder.order.expectedDeliveryDate))
        : "Not specified"}
    </p>
  `).join("")}
  <p>
  Payment Status:
  <strong style="${paymentStatusStyle} display: inline-block; padding: 3px 8px; border-radius: 4px; margin-left: 4px; font-size: 8px; font-weight: 700;">
    ${displayPaymentStatus}
  </strong>
</p>
  
</div>
          </section>
          ${prescriptionSectionHtml}
          <h2 class="section-title">Item Details</h2>

          <table>
            <thead>
              <tr>
                <th style="width: 13%">Type</th>
                <th>Description</th>
                <th style="width: 9%" class="center">Qty</th>
                <th style="width: 19%" class="amount">Unit Price</th>
                <th style="width: 19%" class="amount">Total</th>
              </tr>
            </thead>
            <tbody>
              ${orderRows}
            </tbody>
          </table>

          <div class="totals-wrapper">
            <table class="totals">
              ${totalsRows}
            </table>
          </div>

          

         ${paymentHistoryHtml}

          ${
            bill.notes
              ? `<div class="invoice-notes">
                  <strong>Notes:</strong> ${escapeHtml(bill.notes)}
                </div>`
              : ""
          }
          ${termsHtml}
${paymentInstructionsHtml}
        </main>

        <footer class="invoice-footer">
          <p class="footer-thanks">${footerMessage}</p>
          
        </footer>

      </div>
    </body>
    </html>
  `;
}

function hasPrescriptionData(bill: Bill) {
  return bill.orders.some((billOrder) =>
    billOrder.order.items.some((item) =>
      [
        item.sphRight,
        item.cylRight,
        item.axisRight,
        item.addRight,
        item.visionRight,
        item.sphLeft,
        item.cylLeft,
        item.axisLeft,
        item.addLeft,
        item.visionLeft,
        item.pdDistance,
        item.pdNear,
      ].some((value) => value !== null && value !== undefined)
    )
  );
}

function createPrescriptionHtml(
  bill: Bill,
  pageSize: InvoicePageSize = "A4"
) {
  const prescriptionSections = bill.orders
    .map((billOrder) => {
      const prescriptionItems = billOrder.order.items.filter((item) =>
        [
          item.sphRight,
          item.cylRight,
          item.axisRight,
          item.addRight,
          item.visionRight,
          item.sphLeft,
          item.cylLeft,
          item.axisLeft,
          item.addLeft,
          item.visionLeft,
          item.pdDistance,
          item.pdNear,
        ].some((value) => value !== null && value !== undefined)
      );

      if (prescriptionItems.length === 0) return "";

      return prescriptionItems
        .map(
          (item, index) => `
            <section class="prescription-card">
              <h3>
                Order: ${escapeHtml(billOrder.orderNumberSnapshot)}
                ${prescriptionItems.length > 1 ? ` · Item ${index + 1}` : ""}
              </h3>

              <table>
                <thead>
                  <tr>
                    <th>Eye</th>
                    <th>SPH</th>
                    <th>CYL</th>
                    <th>AXIS</th>
                    <th>ADD</th>
                    <th>Vision</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Right (OD)</strong></td>
                    <td>${escapeHtml(item.sphRight ?? "—")}</td>
                    <td>${escapeHtml(item.cylRight ?? "—")}</td>
                    <td>${escapeHtml(item.axisRight ?? "—")}</td>
                    <td>${escapeHtml(item.addRight ?? "—")}</td>
                    <td>${escapeHtml(item.visionRight || "—")}</td>
                  </tr>
                  <tr>
                    <td><strong>Left (OS)</strong></td>
                    <td>${escapeHtml(item.sphLeft ?? "—")}</td>
                    <td>${escapeHtml(item.cylLeft ?? "—")}</td>
                    <td>${escapeHtml(item.axisLeft ?? "—")}</td>
                    <td>${escapeHtml(item.addLeft ?? "—")}</td>
                    <td>${escapeHtml(item.visionLeft || "—")}</td>
                  </tr>
                </tbody>
              </table>

              <p>
                <strong>PD Distance:</strong>
                ${escapeHtml(item.pdDistance ?? "—")} mm
                &nbsp;&nbsp;
                <strong>PD Near:</strong>
                ${escapeHtml(item.pdNear ?? "—")} mm
              </p>
            </section>
          `
        )
        .join("");
    })
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>Prescription - ${escapeHtml(bill.billNumber)}</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          color: #222;
          font-size: 12px;
          margin: 0;
          padding: 15px;
        }

        .prescription-page {
          width: 100%;
          max-width: 190mm;
          margin: 0 auto;
        }

        h1 {
          text-align: center;
          font-size: 22px;
          margin: 0 0 15px;
          padding-bottom: 10px;
          border-bottom: 2px solid #222;
        }

        .customer-info {
          border: 1px solid #ddd;
          padding: 10px;
          margin-bottom: 15px;
          line-height: 1.8;
        }

        .prescription-card {
          margin-top: 15px;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .prescription-card h3 {
          background: #f1f1f1;
          padding: 8px;
          font-size: 12px;
          margin-bottom: 5px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 5px;
        }

        th, td {
          border: 1px solid #ccc;
          padding: 9px 6px;
          text-align: center;
        }

        th {
          background: #eee;
        }

        .prescription-card p {
          margin-top: 9px;
        }

        @page {
          size: ${pageSize};
          margin: 10mm;
        }

        @media print {
          body {
            padding: 0;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }

        .payment-status {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 8px;
  font-weight: 700;
}

.payment-status.paid {
  color: #188038;
  background: #e6f4ea;
}

.payment-status.unpaid {
  color: #c5221f;
  background: #fce8e6;
}

.payment-status.partial {
  color: #9a6700;
  background: #fff4ce;
}
      </style>
    </head>

    <body>
      <main class="prescription-page">
        <h1>Prescription</h1>

        <div class="customer-info">
          <strong>Customer:</strong>
          ${escapeHtml(bill.customer.name)}
          <br />

          <strong>Mobile:</strong>
          ${escapeHtml(bill.customer.phone || "—")}
          <br />

          <strong>Bill Number:</strong>
          ${escapeHtml(bill.billNumber)}
          <br />

          <strong>Date:</strong>
          ${escapeHtml(formatDate(bill.billDate))}
        </div>

        ${prescriptionSections}
      </main>
    </body>
    </html>
  `;
}

async function getInvoiceHtml(
  bill: Bill,
  pageSize: InvoicePageSize = "A4"
) {
  const [shopProfile, settings] = await Promise.all([
    window.shopProfileAPI.get(),
    window.invoiceSettingsAPI.get(),
  ]);

  return createInvoiceHtml(
    bill,
    shopProfile,
    settings,
    pageSize
  );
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
  const [invoiceSettings, setInvoiceSettings] =
  useState<InvoiceSettings | null>(null);

  async function loadInvoiceSettings() {
  try {
    const settings = await window.invoiceSettingsAPI.get();

    setInvoiceSettings(settings);
    setPaymentMethod(
      settings.defaultPaymentMethod as PaymentMethod
    );
  } catch (err) {
    console.error("Failed to load invoice settings:", err);
    setError("Unable to load invoice settings.");
  }
}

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

  useEffect(() => {
  void loadInvoiceSettings();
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
   setPaymentMethod(
  (invoiceSettings?.defaultPaymentMethod || "Cash") as PaymentMethod
);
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

    // Read the latest saved invoice settings.
    const settings = await window.invoiceSettingsAPI.get();

    const pageSize: InvoicePageSize =
      settings.paperSize === "A5" ? "A5" : "A4";

    // Generate the invoice in the selected paper size.
    const invoiceHtml = await getInvoiceHtml(bill, pageSize);

    // Send invoice HTML and paper size to Electron.
    await window.billingAPI.print(invoiceHtml, pageSize);

    setSuccess(`Print dialog opened (${pageSize}).`);
  } catch (err) {
    console.error("Failed to print bill:", err);
    setError(
      err instanceof Error ? err.message : "Unable to print bill."
    );
  } finally {
    setSaving(false);
  }
}

async function handlePrintPrescription(bill: Bill) {
  try {
    setSaving(true);
    setError("");
    setSuccess("");

    // Always check the latest saved setting.
    const settings = await window.invoiceSettingsAPI.get();

    if (!settings.showPrescriptionPrint) {
      setError("Prescription printing is disabled in Invoice & Billing settings.");
      return;
    }

    if (!hasPrescriptionData(bill)) {
      setError("No prescription details are available in this bill.");
      return;
    }

    const pageSize: InvoicePageSize =
      settings.paperSize === "A5" ? "A5" : "A4";

    const prescriptionHtml = createPrescriptionHtml(
      bill,
      pageSize
    );

    await window.billingAPI.print(
      prescriptionHtml,
      pageSize
    );

    setSuccess(`Prescription print dialog opened (${pageSize}).`);
  } catch (err) {
    console.error("Failed to print prescription:", err);

    setError(
      err instanceof Error
        ? err.message
        : "Unable to print prescription."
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

    // Generate the invoice PDF silently in the temporary folder.
    const pdfResult = await window.billingAPI.generateWhatsAppPdf({
      html: await getInvoiceHtml(bill),
      fileName: bill.billNumber,
    });

    if (!pdfResult.success || !pdfResult.filePath) {
      throw new Error("Unable to generate the invoice PDF.");
    }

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

    // Open the customer's WhatsApp chat with the prepared message.
    await window.billingAPI.openWhatsApp({
      phone,
      message,
    });

    // Automatically attach the generated invoice PDF.
const attachResult = await window.billingAPI.attachWhatsAppPdf(
  pdfResult.filePath
);

if (!attachResult.success) {
  throw new Error("Unable to attach the invoice PDF to WhatsApp.");
}

setSuccess(
  "Invoice PDF attached to WhatsApp. Please review it and press Send."
);

   

  } catch (err) {
    console.error("Failed to share bill through WhatsApp:", err);

    setError(
      err instanceof Error
        ? err.message
        : "Unable to prepare the WhatsApp invoice."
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

  {invoiceSettings?.showPrescriptionPrint &&
  hasPrescriptionData(bill) && (
    <button
      type="button"
      className="all-billing-secondary-btn"
      onClick={() => void handlePrintPrescription(bill)}
      disabled={saving}
    >
      <Receipt size={16} />
      Print Prescription
    </button>
  )}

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

