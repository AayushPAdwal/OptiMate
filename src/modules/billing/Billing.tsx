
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

type InvoiceSettings = Awaited<
  ReturnType<typeof window.invoiceSettingsAPI.get>
>;

type InvoicePageSize = "A4" | "A5";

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
          width: 100%;
          max-width: 134mm;
          min-height: 196mm;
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
          height: 75px;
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

  const [invoiceSettings, setInvoiceSettings] =
  useState<InvoiceSettings | null>(null);

const [invoiceSettingsLoading, setInvoiceSettingsLoading] =
  useState(true);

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

  useEffect(() => {
  void loadInvoiceSettings();
}, []);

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

 const gstRate = invoiceSettings?.defaultGstRate ?? 0;

const taxableAmount = Math.max(
  0,
  selectedSubtotal - discountValue
);

const previewGstAmount =
  Math.round(
    (taxableAmount * gstRate / 100 + Number.EPSILON) * 100
  ) / 100;

const billTotal = Math.round(
  (taxableAmount + previewGstAmount + Number.EPSILON) * 100
) / 100;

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

    const settings = await window.invoiceSettingsAPI.get();

    const pageSize: "A4" | "A5" =
      settings.paperSize === "A5" ? "A5" : "A4";

    const invoiceHtml = await getInvoiceHtml(bill, pageSize);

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

    // Always read the latest saved invoice settings.
    const settings = await window.invoiceSettingsAPI.get();

    if (!settings.showPrescriptionPrint) {
      setError(
        "Prescription printing is disabled in Settings → Invoice & Billing."
      );
      return;
    }

    if (!hasPrescriptionData(bill)) {
      setError("No prescription details are available for this bill.");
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


async function loadInvoiceSettings() {
  try {
    setInvoiceSettingsLoading(true);

    const settings = await window.invoiceSettingsAPI.get();

    setInvoiceSettings(settings);
    setPaymentMethod(
      settings.defaultPaymentMethod as PaymentMethod
    );
  } catch (err) {
    console.error("Failed to load invoice settings:", err);
    setError("Unable to load invoice settings.");
  } finally {
    setInvoiceSettingsLoading(false);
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
  <span>GST ({gstRate}%)</span>
  <strong>{formatCurrency(previewGstAmount)}</strong>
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
  invoiceSettingsLoading ||
  selectedOrderIds.length === 0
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


{invoiceSettings?.showPrescriptionPrint &&
  hasPrescriptionData(bill) && (
    <button
      type="button"
      className="billing-secondary-btn"
      onClick={() => void handlePrintPrescription(bill)}
      disabled={saving || invoiceSettingsLoading}
    >
      <Receipt size={16} />
      Print Prescription
    </button>
  )}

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
    GST is calculated using your configured default rate.
    Existing order advances are carried forward into the bill.
    Additional bill discounts are applied only once.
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
