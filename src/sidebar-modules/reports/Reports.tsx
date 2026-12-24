
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  IndianRupee,
  ShoppingBag,
  Users,
  Wallet,
  RefreshCw,
  TrendingUp,
  ClipboardList,
  CalendarCheck,
  Search,
} from "lucide-react";
import "./Reports.css";
import * as XLSX from "xlsx";

type ReportTab =
  | "Overview"
  | "Sales & Payments"
  | "Orders"
  | "Customers"
  | "Appointments"
  | "Frames"
  | "Laboratory"
  | "Lens Purchases";

type DateRange = "This Month" | "Last Month" | "Last 3 Months" | "This Year" | "All Time" | "Custom";

type Order = Awaited<ReturnType<typeof window.orderAPI.getAll>>[number];
type Bill = Awaited<ReturnType<typeof window.billingAPI.getAll>>[number];
type Customer = Awaited<ReturnType<typeof window.customerAPI.getAll>>[number];
type Appointment = Awaited<ReturnType<typeof window.appointmentAPI.getAll>>[number];
type Frame = Awaited<ReturnType<typeof window.frameAPI.getAll>>[number];
type LaboratoryJob = Awaited<
  ReturnType<typeof window.laboratoryAPI.getAllJobs>
>[number];

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const dateValue = (value: Date | string | null | undefined): Date | null => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const startOfDay = (date: Date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

const endOfDay = (date: Date) => {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
};

const formatDate = (value: Date | string) => {
  const date = dateValue(value);
  return date
    ? date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";
};

const getRangeDates = (range: DateRange) => {
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), 1);
  const end = new Date(today);

  if (range === "Last Month") {
    return {
      start: new Date(today.getFullYear(), today.getMonth() - 1, 1),
      end: new Date(today.getFullYear(), today.getMonth(), 0),
    };
  }

  if (range === "Last 3 Months") {
    return {
      start: new Date(today.getFullYear(), today.getMonth() - 2, 1),
      end,
    };
  }

  if (range === "This Year") {
    return {
      start: new Date(today.getFullYear(), 0, 1),
      end,
    };
  }

  if (range === "All Time") {
    return { start: null, end: null };
  }

  return { start, end };
};

const isWithinRange = (
  value: Date | string | null | undefined,
  start: Date | null,
  end: Date | null
) => {
  const date = dateValue(value);
  if (!date) return false;
  if (start && date < startOfDay(start)) return false;
  if (end && date > endOfDay(end)) return false;
  return true;
};

const StatCard = ({
  label,
  value,
  icon,
  description,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  description: string;
}) => (
  <div className="report-stat-card">
    <div className="report-stat-top">
      <span>{label}</span>
      <div className="report-stat-icon">{icon}</div>
    </div>
    <div className="report-stat-value">{value}</div>
    <div className="report-stat-description">{description}</div>
  </div>
);

const StatusRow = ({
  label,
  count,
  total,
}: {
  label: string;
  count: number;
  total: number;
}) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;

  return (
    <div className="report-status-row">
      <div className="report-status-heading">
        <span>{label}</span>
        <strong>{count}</strong>
      </div>
      <div className="report-progress-track">
        <div
          className="report-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default function Reports() {
  const [activeTab, setActiveTab] = useState<ReportTab>("Overview");
  const [range, setRange] = useState<DateRange>("This Month");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const [orders, setOrders] = useState<Order[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [laboratoryJobs, setLaboratoryJobs] = useState<LaboratoryJob[]>([]);
  const [lensPurchases, setLensPurchases] = useState<
  Awaited<ReturnType<typeof window.lensPurchaseAPI.getAllPurchases>>
>([]);

const [supplierBills, setSupplierBills] = useState<
  Awaited<ReturnType<typeof window.lensPurchaseAPI.getAllSupplierBills>>
>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [
  orderData,
  billData,
  customerData,
  appointmentData,
  frameData,
  laboratoryData,
  purchaseData,
  supplierBillData,
] = await Promise.all([
  window.orderAPI.getAll(),
  window.billingAPI.getAll(),
  window.customerAPI.getAll(),
  window.appointmentAPI.getAll(),
  window.frameAPI.getAll(),
  window.laboratoryAPI.getAllJobs(),
  window.lensPurchaseAPI.getAllPurchases(),
  window.lensPurchaseAPI.getAllSupplierBills(),
]);

setOrders(orderData);
setBills(billData);
setCustomers(customerData);
setAppointments(appointmentData);
setFrames(frameData);
setLaboratoryJobs(laboratoryData);
setLensPurchases(purchaseData);
setSupplierBills(supplierBillData);

    } catch (err) {
      console.error("Reports loading failed:", err);
      setError(
        err instanceof Error ? err.message : "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadReports();
  }, [loadReports]);

  const { startDate, endDate } = useMemo(() => {
    if (range === "Custom") {
      return {
        startDate: customStart ? new Date(`${customStart}T00:00:00`) : null,
        endDate: customEnd ? new Date(`${customEnd}T23:59:59.999`) : null,
      };
    }

    const dates = getRangeDates(range);
    return { startDate: dates.start, endDate: dates.end };
  }, [range, customStart, customEnd]);

  const filteredBills = useMemo(
    () =>
      bills.filter(
        (bill) =>
          bill.status !== "Cancelled" &&
          isWithinRange(bill.billDate, startDate, endDate)
      ),
    [bills, startDate, endDate]
  );

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) =>
        isWithinRange(order.orderDate, startDate, endDate)
      ),
    [orders, startDate, endDate]
  );

  const filteredCustomers = useMemo(
    () =>
      customers.filter((customer) =>
        isWithinRange(customer.createdAt, startDate, endDate)
      ),
    [customers, startDate, endDate]
  );

  const filteredAppointments = useMemo(
    () =>
      appointments.filter((appointment) =>
        isWithinRange(appointment.appointmentDate, startDate, endDate)
      ),
    [appointments, startDate, endDate]
  );

  const filteredLaboratoryJobs = useMemo(
  () =>
    laboratoryJobs.filter((job) =>
      isWithinRange(job.createdAt, startDate, endDate)
    ),
  [laboratoryJobs, startDate, endDate]
);

const filteredLensPurchases = useMemo(
  () =>
    lensPurchases.filter((purchase) =>
      isWithinRange(purchase.orderDate, startDate, endDate)
    ),
  [lensPurchases, startDate, endDate]
);

const filteredSupplierBills = useMemo(
  () =>
    supplierBills.filter(
      (bill) =>
        bill.status !== "Cancelled" &&
        isWithinRange(bill.billDate, startDate, endDate)
    ),
  [supplierBills, startDate, endDate]
);

const lensPurchaseReport = useMemo(() => {
  const validPurchases = filteredLensPurchases.filter(
    (purchase) => purchase.status !== "Cancelled"
  );

  const totalQuantity = validPurchases.reduce(
    (sum, purchase) => sum + purchase.quantity,
    0
  );

  const totalPurchaseCost = validPurchases.reduce(
    (sum, purchase) => sum + purchase.totalCost,
    0
  );

  const receivedPurchases = validPurchases.filter(
    (purchase) =>
      purchase.status === "Received" ||
      purchase.status === "Completed"
  ).length;

  const pendingPurchases = validPurchases.filter(
    (purchase) =>
      purchase.status === "Not Ordered" ||
      purchase.status === "Ordered" ||
      purchase.status === "Sent to Lab"
  ).length;

  const supplierBillTotal = filteredSupplierBills.reduce(
    (sum, bill) => sum + bill.totalAmount,
    0
  );

  const supplierBillPaid = filteredSupplierBills.reduce(
    (sum, bill) => sum + bill.paidAmount,
    0
  );

  const supplierBillBalance = filteredSupplierBills.reduce(
    (sum, bill) => sum + bill.balanceAmount,
    0
  );

  const statuses = [
    "Not Ordered",
    "Ordered",
    "Received",
    "Sent to Lab",
    "Completed",
    "Cancelled",
  ];

  const statusCounts = statuses.map((status) => ({
    status,
    count: filteredLensPurchases.filter(
      (purchase) => purchase.status === status
    ).length,
  }));

  return {
    totalPurchases: filteredLensPurchases.length,
    totalQuantity,
    totalPurchaseCost,
    receivedPurchases,
    pendingPurchases,
    supplierBillCount: filteredSupplierBills.length,
    supplierBillTotal,
    supplierBillPaid,
    supplierBillBalance,
    statusCounts,
  };
}, [filteredLensPurchases, filteredSupplierBills]);

const laboratoryReport = useMemo(() => {
  const statuses = [
    "Pending",
    "Sent to Lab",
    "In Progress",
    "Received",
    "Quality Check",
    "Completed",
    "Cancelled",
  ];

  const statusCounts = statuses.map((status) => ({
    status,
    count: filteredLaboratoryJobs.filter(
      (job) => job.status === status
    ).length,
  }));

  const activeJobs = filteredLaboratoryJobs.filter(
    (job) => job.status !== "Completed" && job.status !== "Cancelled"
  );

  const totalCharges = filteredLaboratoryJobs
    .filter((job) => job.status !== "Cancelled")
    .reduce((sum, job) => sum + job.labCharges, 0);

  const completedJobs = filteredLaboratoryJobs.filter(
    (job) => job.status === "Completed"
  ).length;

  const cancelledJobs = filteredLaboratoryJobs.filter(
    (job) => job.status === "Cancelled"
  ).length;

  return {
    totalJobs: filteredLaboratoryJobs.length,
    activeJobs: activeJobs.length,
    completedJobs,
    cancelledJobs,
    totalCharges,
    statusCounts,
  };
}, [filteredLaboratoryJobs]);

  const frameVariants = useMemo(
  () =>
    frames.flatMap((frame) =>
      (frame.variants ?? []).map((variant) => ({
        id: variant.id,
        brand: frame.brand,
        model: variant.model,
        color: variant.color,
        size: variant.size,
        purchasePrice: variant.purchasePrice,
        sellingPrice: variant.sellingPrice,
        physicalQuantity: variant.physicalQuantity,
        reservedQuantity: variant.reservedQuantity,
        availableQuantity: variant.availableQuantity,
        reorderLevel: variant.reorderLevel,
      }))
    ),
  [frames]
);

const frameReport = useMemo(() => {
  const physicalStock = frameVariants.reduce(
    (sum, item) => sum + item.physicalQuantity,
    0
  );

  const availableStock = frameVariants.reduce(
    (sum, item) => sum + item.availableQuantity,
    0
  );

  const reservedStock = frameVariants.reduce(
    (sum, item) => sum + item.reservedQuantity,
    0
  );

  const purchaseValue = frameVariants.reduce(
    (sum, item) =>
      sum + item.physicalQuantity * item.purchasePrice,
    0
  );

  const sellingValue = frameVariants.reduce(
    (sum, item) =>
      sum + item.physicalQuantity * item.sellingPrice,
    0
  );

  const lowStockVariants = frameVariants.filter(
    (item) =>
      item.availableQuantity === 0 ||
      item.availableQuantity <= item.reorderLevel
  );

  return {
    totalModels: frames.length,
    totalVariants: frameVariants.length,
    physicalStock,
    availableStock,
    reservedStock,
    purchaseValue,
    sellingValue,
    lowStockVariants,
  };
}, [frames, frameVariants]);

  const report = useMemo(() => {
    const totalSales = filteredBills.reduce(
      (sum, bill) => sum + bill.totalAmount,
      0
    );

    const totalReceived = bills
  .filter((bill) => bill.status !== "Cancelled")
  .reduce(
    (sum, bill) =>
      sum +
      bill.payments
        .filter((payment) =>
          isWithinRange(payment.paymentDate, startDate, endDate)
        )
        .reduce((paymentSum, payment) => paymentSum + payment.amount, 0),
    0
  );

    const outstanding = filteredBills.reduce(
      (sum, bill) => sum + Math.max(0, bill.balanceAmount),
      0
    );

    const orderStatuses = [
      "Pending",
      "In Progress",
      "Ready",
      "Delivered",
      "Cancelled",
    ];

    const orderStatusCounts = orderStatuses.map((status) => ({
      status,
      count: filteredOrders.filter((order) => order.status === status).length,
    }));

    const appointmentStatuses = Array.from(
      new Set(filteredAppointments.map((appointment) => appointment.status))
    ).map((status) => ({
      status,
      count: filteredAppointments.filter(
        (appointment) => appointment.status === status
      ).length,
    }));

    const paymentMethods = ["Cash", "UPI", "Card", "Bank Transfer", "Other"];

    const paymentMethodTotals = paymentMethods.map((method) => ({
  method,
  amount: bills
    .filter((bill) => bill.status !== "Cancelled")
    .reduce(
      (sum, bill) =>
        sum +
        bill.payments
          .filter(
            (payment) =>
              payment.paymentMethod === method &&
              isWithinRange(payment.paymentDate, startDate, endDate)
          )
          .reduce((paymentSum, payment) => paymentSum + payment.amount, 0),
      0
    ),
}));

    return {
      totalSales,
      totalReceived,
      outstanding,
      orderStatusCounts,
      appointmentStatuses,
      paymentMethodTotals,
    };
  }, [
    filteredBills,
    filteredOrders,
    filteredAppointments,
    startDate,
    endDate,
  ]);

  const tabs: ReportTab[] = [
  "Overview",
  "Sales & Payments",
  "Orders",
  "Customers",
  "Appointments",
  "Frames",
  "Laboratory",
  "Lens Purchases",
];

  const resetFilters = () => {
    setRange("This Month");
    setCustomStart("");
    setCustomEnd("");
  };

  const exportToExcel = () => {
  const workbook = XLSX.utils.book_new();

  const addSheet = (name: string, rows: Record<string, string | number>[]) => {
    const worksheet = XLSX.utils.json_to_sheet(rows);

    worksheet["!cols"] = Object.keys(rows[0] || {}).map((key) => ({
      wch: Math.max(key.length + 4, 16),
    }));

    XLSX.utils.book_append_sheet(workbook, worksheet, name);
  };

  const period =
    range === "Custom"
      ? `${customStart || "Start"} to ${customEnd || "End"}`
      : range;

  let summary: Record<string, string | number>[] = [];
  let details: Record<string, string | number>[] = [];

  switch (activeTab) {
    case "Overview":
      summary = [
        { Metric: "Total Sales", Value: report.totalSales },
        { Metric: "Money Received", Value: report.totalReceived },
        { Metric: "Outstanding", Value: report.outstanding },
        { Metric: "Total Orders", Value: filteredOrders.length },
        { Metric: "New Customers", Value: filteredCustomers.length },
        { Metric: "Appointments", Value: filteredAppointments.length },
      ];
      details = filteredBills.map((bill) => ({
        "Bill Number": bill.billNumber,
        Customer: bill.customer.name,
        "Bill Date": bill.billDate ? formatDate(bill.billDate) : "—",
        Total: bill.totalAmount,
        Paid: bill.paidAmount,
        Balance: bill.balanceAmount,
      }));
      break;

    case "Sales & Payments":
      summary = [
        { Metric: "Total Sales", Value: report.totalSales },
        { Metric: "Collections", Value: report.totalReceived },
        { Metric: "Outstanding", Value: report.outstanding },
      ];
      details = filteredBills.map((bill) => ({
        "Bill Number": bill.billNumber,
        Customer: bill.customer.name,
        "Bill Date": bill.billDate ? formatDate(bill.billDate) : "—",
        Total: bill.totalAmount,
        Paid: bill.paidAmount,
        Balance: bill.balanceAmount,
      }));
      break;

    case "Orders":
      summary = [
        { Metric: "Total Orders", Value: filteredOrders.length },
        {
          Metric: "Delivered",
          Value: filteredOrders.filter((o) => o.status === "Delivered").length,
        },
      ];
      details = filteredOrders.map((order) => ({
        "Order Number": order.orderNumber,
        Customer: order.customer.name,
        "Order Date": order.orderDate ? formatDate(order.orderDate) : "—",
        "Expected Delivery": order.expectedDeliveryDate
          ? formatDate(order.expectedDeliveryDate)
          : "—",
        Status: order.status,
        Amount: order.totalAmount,
      }));
      break;

    case "Customers":
      summary = [
        { Metric: "Total Registered Customers", Value: customers.length },
        { Metric: "New Customers", Value: filteredCustomers.length },
      ];
      details = filteredCustomers.map((customer) => ({
        Name: customer.name,
        Phone: customer.phone,
        Email: customer.email || "—",
        "Registration Date": formatDate(customer.createdAt),
      }));
      break;

    case "Appointments":
      summary = [
        { Metric: "Total Appointments", Value: filteredAppointments.length },
        {
          Metric: "Completed",
          Value: filteredAppointments.filter((a) => a.status === "Completed").length,
        },
        {
          Metric: "Cancelled",
          Value: filteredAppointments.filter((a) => a.status === "Cancelled").length,
        },
      ];
      details = filteredAppointments.map((appointment) => ({
        "Appointment Number": appointment.appointmentNumber,
        Customer: appointment.customer?.name || "—",
        Date: formatDate(appointment.appointmentDate),
        Type: appointment.appointmentType,
        Status: appointment.status,
        Reason: appointment.reason || "—",
      }));
      break;

    case "Frames":
      summary = [
        { Metric: "Frame Models", Value: frameReport.totalModels },
        { Metric: "Total Variants", Value: frameReport.totalVariants },
        { Metric: "Physical Stock", Value: frameReport.physicalStock },
        { Metric: "Available Stock", Value: frameReport.availableStock },
        { Metric: "Reserved Stock", Value: frameReport.reservedStock },
        { Metric: "Purchase Value", Value: frameReport.purchaseValue },
        { Metric: "Selling Value", Value: frameReport.sellingValue },
        { Metric: "Low Stock Variants", Value: frameReport.lowStockVariants.length },
      ];
      details = frameVariants.map((item) => ({
        Brand: item.brand,
        Model: item.model,
        Colour: item.color,
        Size: item.size,
        Physical: item.physicalQuantity,
        Reserved: item.reservedQuantity,
        Available: item.availableQuantity,
        "Reorder Level": item.reorderLevel,
        "Purchase Price": item.purchasePrice,
        "Selling Price": item.sellingPrice,
      }));
      break;

    case "Laboratory":
      summary = [
        { Metric: "Total Jobs", Value: laboratoryReport.totalJobs },
        { Metric: "Active Jobs", Value: laboratoryReport.activeJobs },
        { Metric: "Completed Jobs", Value: laboratoryReport.completedJobs },
        { Metric: "Cancelled Jobs", Value: laboratoryReport.cancelledJobs },
        { Metric: "Total Lab Charges", Value: laboratoryReport.totalCharges },
      ];
      details = filteredLaboratoryJobs.map((job) => ({
        "Job Number": job.jobNumber,
        "Order Number": job.order?.orderNumber || "—",
        Customer: job.order?.customer?.name || "—",
        Laboratory: job.laboratory?.name || "—",
        "Sent Date": job.sentDate ? formatDate(job.sentDate) : "—",
        "Expected Return": job.expectedReturnDate
          ? formatDate(job.expectedReturnDate)
          : "—",
        "Received Date": job.receivedDate ? formatDate(job.receivedDate) : "—",
        Status: job.status,
        "Lab Charges": job.labCharges,
      }));
      break;

    case "Lens Purchases":
      summary = [
        { Metric: "Total Purchases", Value: lensPurchaseReport.totalPurchases },
        { Metric: "Total Lens Quantity", Value: lensPurchaseReport.totalQuantity },
        { Metric: "Purchase Value", Value: lensPurchaseReport.totalPurchaseCost },
        { Metric: "Received Purchases", Value: lensPurchaseReport.receivedPurchases },
        { Metric: "Pending Purchases", Value: lensPurchaseReport.pendingPurchases },
        { Metric: "Supplier Bills", Value: lensPurchaseReport.supplierBillCount },
        { Metric: "Total Billed", Value: lensPurchaseReport.supplierBillTotal },
        { Metric: "Amount Paid", Value: lensPurchaseReport.supplierBillPaid },
        { Metric: "Outstanding Balance", Value: lensPurchaseReport.supplierBillBalance },
      ];
      details = filteredLensPurchases.map((purchase) => ({
        Supplier: purchase.supplier?.name || "—",
        "Order Number": purchase.order?.orderNumber || "—",
        "Order Date": purchase.orderDate ? formatDate(purchase.orderDate) : "—",
        "Expected Arrival": purchase.expectedArrivalDate
          ? formatDate(purchase.expectedArrivalDate)
          : "—",
        "Received Date": purchase.receivedDate
          ? formatDate(purchase.receivedDate)
          : "—",
        Quantity: purchase.quantity,
        "Unit Cost": purchase.unitCost,
        "Total Cost": purchase.totalCost,
        Status: purchase.status,
      }));

      addSheet(
        "Supplier Bills",
        filteredSupplierBills.map((bill) => ({
          "Bill Date": bill.billDate ? formatDate(bill.billDate) : "—",
          Status: bill.status,
          "Total Amount": bill.totalAmount,
          "Paid Amount": bill.paidAmount,
          Balance: bill.balanceAmount,
        }))
      );
      break;
  }

  addSheet("Summary", [
    { Report: activeTab, "Report Period": period },
    ...summary,
  ]);

  addSheet("Details", details);

  const fileName = `OptiMate_${activeTab.replace(/[^a-zA-Z0-9]/g, "_")}_${new Date()
    .toISOString()
    .slice(0, 10)}.xlsx`;

  XLSX.writeFile(workbook, fileName);
};


const exportToPdf = async () => {
  const period =
    range === "Custom"
      ? `${customStart || "Start"} to ${customEnd || "End"}`
      : range;

  type ReportRow = Record<string, string | number>;

  let summary: ReportRow[] = [];
  let details: ReportRow[] = [];
  let extraDetails: ReportRow[] = [];
  let extraTitle = "";

  switch (activeTab) {
    case "Overview":
      summary = [
        { Metric: "Total Sales", Value: currency(report.totalSales) },
        { Metric: "Money Received", Value: currency(report.totalReceived) },
        { Metric: "Outstanding", Value: currency(report.outstanding) },
        { Metric: "Total Orders", Value: filteredOrders.length },
        { Metric: "New Customers", Value: filteredCustomers.length },
        { Metric: "Appointments", Value: filteredAppointments.length },
        { Metric: "Bills Generated", Value: filteredBills.length },
      ];
      details = filteredBills.map((bill) => ({
        "Bill Number": bill.billNumber,
        Customer: bill.customer.name,
        Date: formatDate(bill.billDate),
        Total: currency(bill.totalAmount),
        Paid: currency(bill.paidAmount),
        Balance: currency(bill.balanceAmount),
      }));
      break;

    case "Sales & Payments":
      summary = [
        { Metric: "Total Sales", Value: currency(report.totalSales) },
        { Metric: "Collections", Value: currency(report.totalReceived) },
        { Metric: "Outstanding", Value: currency(report.outstanding) },
      ];
      details = filteredBills.map((bill) => ({
        "Bill Number": bill.billNumber,
        Customer: bill.customer.name,
        Date: formatDate(bill.billDate),
        Total: currency(bill.totalAmount),
        Paid: currency(bill.paidAmount),
        Balance: currency(bill.balanceAmount),
      }));
      extraTitle = "Payment Method Breakdown";
      extraDetails = report.paymentMethodTotals.map((item) => ({
        "Payment Method": item.method,
        "Amount Received": currency(item.amount),
      }));
      break;

    case "Orders":
      summary = [
        { Metric: "Total Orders", Value: filteredOrders.length },
        {
          Metric: "Delivered",
          Value: filteredOrders.filter((o) => o.status === "Delivered").length,
        },
        {
          Metric: "Pending",
          Value: filteredOrders.filter((o) =>
            ["Pending", "In Progress", "Ready"].includes(o.status)
          ).length,
        },
      ];
      details = filteredOrders.map((order) => ({
        "Order Number": order.orderNumber,
        Customer: order.customer.name,
        Date: formatDate(order.orderDate),
        "Expected Delivery": order.expectedDeliveryDate
          ? formatDate(order.expectedDeliveryDate)
          : "—",
        Status: order.status,
        Amount: currency(order.totalAmount),
      }));
      break;

    case "Customers":
      summary = [
        { Metric: "Total Registered Customers", Value: customers.length },
        { Metric: "New Customers", Value: filteredCustomers.length },
      ];
      details = filteredCustomers.map((customer) => ({
        Name: customer.name,
        Phone: customer.phone,
        Email: customer.email || "—",
        "Registration Date": formatDate(customer.createdAt),
      }));
      break;

    case "Appointments":
      summary = [
        { Metric: "Total Appointments", Value: filteredAppointments.length },
        {
          Metric: "Completed",
          Value: filteredAppointments.filter((a) => a.status === "Completed").length,
        },
        {
          Metric: "Cancelled",
          Value: filteredAppointments.filter((a) => a.status === "Cancelled").length,
        },
      ];
      details = filteredAppointments.map((appointment) => ({
        "Appointment Number": appointment.appointmentNumber,
        Customer: appointment.customer?.name || "—",
        Date: formatDate(appointment.appointmentDate),
        Type: appointment.appointmentType,
        Status: appointment.status,
        Reason: appointment.reason || "—",
      }));
      break;

    case "Frames":
      summary = [
        { Metric: "Frame Models", Value: frameReport.totalModels },
        { Metric: "Total Variants", Value: frameReport.totalVariants },
        { Metric: "Physical Stock", Value: frameReport.physicalStock },
        { Metric: "Available Stock", Value: frameReport.availableStock },
        { Metric: "Reserved Stock", Value: frameReport.reservedStock },
        { Metric: "Purchase Value", Value: currency(frameReport.purchaseValue) },
        { Metric: "Selling Value", Value: currency(frameReport.sellingValue) },
        { Metric: "Low Stock Variants", Value: frameReport.lowStockVariants.length },
      ];
      details = frameVariants.map((item) => ({
        Brand: item.brand,
        Model: item.model,
        Colour: item.color,
        Size: item.size,
        Physical: item.physicalQuantity,
        Reserved: item.reservedQuantity,
        Available: item.availableQuantity,
        "Reorder Level": item.reorderLevel,
        "Purchase Price": currency(item.purchasePrice),
        "Selling Price": currency(item.sellingPrice),
      }));
      extraTitle = "Low Stock Alerts";
      extraDetails = frameReport.lowStockVariants.map((item) => ({
        Brand: item.brand,
        Model: item.model,
        Colour: item.color,
        Size: item.size,
        Available: item.availableQuantity,
        "Reorder Level": item.reorderLevel,
      }));
      break;

    case "Laboratory":
      summary = [
        { Metric: "Total Jobs", Value: laboratoryReport.totalJobs },
        { Metric: "Active Jobs", Value: laboratoryReport.activeJobs },
        { Metric: "Completed Jobs", Value: laboratoryReport.completedJobs },
        { Metric: "Cancelled Jobs", Value: laboratoryReport.cancelledJobs },
        { Metric: "Total Lab Charges", Value: currency(laboratoryReport.totalCharges) },
      ];
      details = filteredLaboratoryJobs.map((job) => ({
        "Job Number": job.jobNumber,
        "Order Number": job.order?.orderNumber || "—",
        Customer: job.order?.customer?.name || "—",
        Laboratory: job.laboratory?.name || "—",
        "Sent Date": job.sentDate ? formatDate(job.sentDate) : "—",
        "Expected Return": job.expectedReturnDate
          ? formatDate(job.expectedReturnDate)
          : "—",
        "Received Date": job.receivedDate ? formatDate(job.receivedDate) : "—",
        Status: job.status,
        "Lab Charges": currency(job.labCharges),
      }));
      break;

    case "Lens Purchases":
      summary = [
        { Metric: "Total Purchases", Value: lensPurchaseReport.totalPurchases },
        { Metric: "Total Lens Quantity", Value: lensPurchaseReport.totalQuantity },
        { Metric: "Purchase Value", Value: currency(lensPurchaseReport.totalPurchaseCost) },
        { Metric: "Received Purchases", Value: lensPurchaseReport.receivedPurchases },
        { Metric: "Pending Purchases", Value: lensPurchaseReport.pendingPurchases },
        { Metric: "Supplier Bills", Value: lensPurchaseReport.supplierBillCount },
        { Metric: "Total Billed", Value: currency(lensPurchaseReport.supplierBillTotal) },
        { Metric: "Amount Paid", Value: currency(lensPurchaseReport.supplierBillPaid) },
        { Metric: "Outstanding Balance", Value: currency(lensPurchaseReport.supplierBillBalance) },
      ];
      details = filteredLensPurchases.map((purchase) => ({
        Supplier: purchase.supplier?.name || "—",
        "Order Number": purchase.order?.orderNumber || "—",
        "Order Date": purchase.orderDate ? formatDate(purchase.orderDate) : "—",
        "Expected Arrival": purchase.expectedArrivalDate
          ? formatDate(purchase.expectedArrivalDate)
          : "—",
        "Received Date": purchase.receivedDate
          ? formatDate(purchase.receivedDate)
          : "—",
        Quantity: purchase.quantity,
        "Unit Cost": currency(purchase.unitCost),
        "Total Cost": currency(purchase.totalCost),
        Status: purchase.status,
      }));
      extraTitle = "Supplier Bills";
      extraDetails = filteredSupplierBills.map((bill) => ({
        "Bill Date": bill.billDate ? formatDate(bill.billDate) : "—",
        Status: bill.status,
        "Total Amount": currency(bill.totalAmount),
        "Paid Amount": currency(bill.paidAmount),
        Balance: currency(bill.balanceAmount),
      }));
      break;
  }

  const escapeHtml = (value: unknown) =>
    String(value ?? "—").replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });

  const makeTable = (rows: ReportRow[]) => {
    if (rows.length === 0) {
      return `<p class="empty">No records found for this report period.</p>`;
    }

    const columns = Object.keys(rows[0]);

    return `
      <table>
        <thead>
          <tr>${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              ${columns.map((column) => `<td>${escapeHtml(row[column])}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  };

  const shop = await window.shopProfileAPI.get().catch(() => null);
  const shopName = shop?.shopName || "Ganesh Optician";
  const shopAddress = shop?.address || "";
  const shopContact = [shop?.mobile1, shop?.mobile2].filter(Boolean).join(" / ");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(activeTab)} Report</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 14mm 10mm;
        }

        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          color: #202938;
          font-size: 10px;
          line-height: 1.45;
        }

        .header {
          text-align: center;
          border-bottom: 2px solid #263b59;
          padding-bottom: 12px;
          margin-bottom: 18px;
        }

        .shop-name {
          font-size: 21px;
          font-weight: bold;
          color: #1d3557;
          margin: 0 0 4px;
        }

        .shop-info {
          color: #5c6675;
          font-size: 9px;
        }

        h1 {
          font-size: 17px;
          margin: 16px 0 4px;
        }

        .period {
          color: #5c6675;
          font-size: 10px;
        }

        h2 {
          font-size: 13px;
          margin: 20px 0 8px;
          color: #1d3557;
          page-break-after: avoid;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 15px;
          table-layout: auto;
        }

        thead {
          display: table-header-group;
        }

        tr {
          page-break-inside: avoid;
        }

        th, td {
          border: 1px solid #d9dee7;
          padding: 6px 5px;
          text-align: left;
          vertical-align: top;
          overflow-wrap: anywhere;
        }

        th {
          background: #edf1f6;
          color: #24364d;
          font-weight: bold;
        }

        tbody tr:nth-child(even) {
          background: #f8f9fb;
        }

        .summary-table {
          max-width: 500px;
        }

        .summary-table td:first-child {
          width: 55%;
          font-weight: bold;
        }

        .empty {
          color: #687386;
          font-style: italic;
          padding: 8px 0;
        }

        .footer {
          margin-top: 25px;
          border-top: 1px solid #d9dee7;
          padding-top: 7px;
          color: #788292;
          font-size: 8px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <p class="shop-name">${escapeHtml(shopName)}</p>
        ${shopAddress ? `<div class="shop-info">${escapeHtml(shopAddress)}</div>` : ""}
        ${shopContact ? `<div class="shop-info">Contact: ${escapeHtml(shopContact)}</div>` : ""}
        <h1>${escapeHtml(activeTab)} Report</h1>
        <div class="period">Reporting Period: ${escapeHtml(period)}</div>
      </div>

      <h2>Summary</h2>
      <table class="summary-table">
        <tbody>
          ${summary.map((item) => `
            <tr>
              <td>${escapeHtml(item.Metric)}</td>
              <td>${escapeHtml(item.Value)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h2>${escapeHtml(activeTab)} Details</h2>
      ${makeTable(details)}

      ${extraTitle ? `<h2>${escapeHtml(extraTitle)}</h2>${makeTable(extraDetails)}` : ""}

      <div class="footer">
        Generated by OptiMate on ${escapeHtml(new Date().toLocaleString("en-IN"))}
      </div>
    </body>
    </html>
  `;

  const fileName = `OptiMate_${activeTab.replace(/[^a-zA-Z0-9]/g, "_")}_${new Date()
    .toISOString()
    .slice(0, 10)}.pdf`;

  try {
    const result = await window.reportsAPI.exportPdf({
      html,
      fileName,
    });

    if (result.canceled) return;

    window.alert(`PDF saved successfully:\n${result.filePath}`);
  } catch (error) {
    console.error("PDF export failed:", error);
    window.alert(
      error instanceof Error ? error.message : "Unable to export report PDF."
    );
  }
};

  if (loading) {
    return (
      <div className="reports-page">
        <div className="reports-loading">
          <RefreshCw className="reports-spin" size={22} />
          <p>Preparing your reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-page">
        <div className="reports-error">
          <h3>Unable to load reports</h3>
          <p>{error}</p>
          <button onClick={() => void loadReports()}>
            <RefreshCw size={16} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Understand your shop's performance and business activity.</p>
        </div>

        <div className="reports-header-actions">
  <button
    className="reports-export"
    onClick={exportToExcel}
  >
    <ShoppingBag size={16} />
    Export Excel
  </button>

  

<button
  className="reports-export reports-pdf"
  onClick={() => void exportToPdf()}
>
  <ClipboardList size={16} />
  Export PDF
</button>

  <button className="reports-refresh" onClick={() => void loadReports()}>
    <RefreshCw size={16} /> Refresh
  </button>
</div>
      </div>

      <div className="reports-filter-panel">
        <div className="reports-filter-title">
          <CalendarDays size={18} />
          <span>Report Period</span>
        </div>

        <div className="reports-filter-controls">
          <select
            value={range}
            onChange={(event) => setRange(event.target.value as DateRange)}
          >
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
            <option>All Time</option>
            <option>Custom</option>
          </select>

          {range === "Custom" && (
            <>
              <input
                type="date"
                value={customStart}
                max={customEnd || undefined}
                onChange={(event) => setCustomStart(event.target.value)}
              />
              <span>to</span>
              <input
                type="date"
                value={customEnd}
                min={customStart || undefined}
                onChange={(event) => setCustomEnd(event.target.value)}
              />
            </>
          )}

          <button className="reports-reset" onClick={resetFilters}>
            Reset
          </button>
        </div>
      </div>

      <div className="reports-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <>
          <div className="reports-section-heading">
            <div>
              <h2>Business Overview</h2>
              <p>Summary for the selected reporting period.</p>
            </div>
          </div>

          <div className="reports-stat-grid">
            <StatCard
              label="Total Sales"
              value={currency(report.totalSales)}
              icon={<IndianRupee size={20} />}
              description={`${filteredBills.length} bills in selected period`}
            />
            <StatCard
              label="Money Received"
              value={currency(report.totalReceived)}
              icon={<Wallet size={20} />}
              description="Payments received during this period"
            />
            <StatCard
              label="Outstanding"
              value={currency(report.outstanding)}
              icon={<TrendingUp size={20} />}
              description="Current balance on selected bills"
            />
            <StatCard
              label="Total Orders"
              value={String(filteredOrders.length)}
              icon={<ShoppingBag size={20} />}
              description="Orders created during this period"
            />
          </div>

          <div className="reports-content-grid">
            <section className="reports-panel">
              <div className="reports-panel-heading">
                <div>
                  <h3>Order Status</h3>
                  <p>Orders grouped by their current status.</p>
                </div>
                <ClipboardList size={19} />
              </div>
              {report.orderStatusCounts.map((item) => (
                <StatusRow
                  key={item.status}
                  label={item.status}
                  count={item.count}
                  total={filteredOrders.length}
                />
              ))}
            </section>

            <section className="reports-panel">
              <div className="reports-panel-heading">
                <div>
                  <h3>Appointment Status</h3>
                  <p>Appointments in the selected period.</p>
                </div>
                <CalendarCheck size={19} />
              </div>
              {report.appointmentStatuses.length === 0 ? (
                <p className="reports-empty">No appointments in this period.</p>
              ) : (
                report.appointmentStatuses.map((item) => (
                  <StatusRow
                    key={item.status}
                    label={item.status}
                    count={item.count}
                    total={filteredAppointments.length}
                  />
                ))
              )}
            </section>
          </div>

          <div className="reports-stat-grid reports-secondary-grid">
            <StatCard
              label="New Customers"
              value={String(filteredCustomers.length)}
              icon={<Users size={20} />}
              description="Customers registered in this period"
            />
            <StatCard
              label="Appointments"
              value={String(filteredAppointments.length)}
              icon={<CalendarCheck size={20} />}
              description="Appointments scheduled in this period"
            />
            <StatCard
              label="Bills Generated"
              value={String(filteredBills.length)}
              icon={<Search size={20} />}
              description="Non-cancelled bills"
            />
          </div>
        </>
      )}

      {activeTab === "Sales & Payments" && (
        <>
          <div className="reports-section-heading">
            <div>
              <h2>Sales & Payments</h2>
              <p>Bill values and actual payments received during this period.</p>
            </div>
          </div>

          <div className="reports-stat-grid">
            <StatCard
              label="Sales"
              value={currency(report.totalSales)}
              icon={<IndianRupee size={20} />}
              description="Based on bill dates"
            />
            <StatCard
              label="Collections"
              value={currency(report.totalReceived)}
              icon={<Wallet size={20} />}
              description="Based on payment dates"
            />
            <StatCard
              label="Outstanding"
              value={currency(report.outstanding)}
              icon={<TrendingUp size={20} />}
              description="Current balance on selected bills"
            />
          </div>

          <section className="reports-panel reports-table-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Payment Method Breakdown</h3>
                <p>Payments grouped by method and payment date.</p>
              </div>
            </div>
            <div className="reports-table-wrap">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Payment Method</th>
                    <th>Amount Received</th>
                  </tr>
                </thead>
                <tbody>
                  {report.paymentMethodTotals.map((item) => (
                    <tr key={item.method}>
                      <td>{item.method}</td>
                      <td>{currency(item.amount)}</td>
                    </tr>
                  ))}
                  <tr className="reports-total-row">
                    <td>Total</td>
                    <td>{currency(report.totalReceived)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="reports-panel reports-table-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Bill Summary</h3>
                <p>Non-cancelled bills created during this period.</p>
              </div>
            </div>
            <div className="reports-table-wrap">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Bill Number</th>
                    <th>Customer</th>
                    <th>Bill Date</th>
                    <th>Total</th>
                    <th>Paid</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBills.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="reports-empty">
                        No bills found for this period.
                      </td>
                    </tr>
                  ) : (
                    filteredBills.map((bill) => (
                      <tr key={bill.id}>
                        <td>{bill.billNumber}</td>
                        <td>{bill.customer.name}</td>
                        <td>{formatDate(bill.billDate)}</td>
                        <td>{currency(bill.totalAmount)}</td>
                        <td>{currency(bill.paidAmount)}</td>
                        <td>{currency(bill.balanceAmount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === "Orders" && (
        <>
          <div className="reports-section-heading">
            <div>
              <h2>Order Reports</h2>
              <p>All spectacle orders created during this period.</p>
            </div>
          </div>

          <div className="reports-stat-grid">
            <StatCard
              label="Total Orders"
              value={String(filteredOrders.length)}
              icon={<ShoppingBag size={20} />}
              description="Orders in selected period"
            />
            <StatCard
              label="Delivered"
              value={String(
                filteredOrders.filter((order) => order.status === "Delivered").length
              )}
              icon={<ClipboardList size={20} />}
              description="Successfully delivered orders"
            />
            <StatCard
              label="Pending"
              value={String(
                filteredOrders.filter((order) =>
                  ["Pending", "In Progress", "Ready"].includes(order.status)
                ).length
              )}
              icon={<CalendarCheck size={20} />}
              description="Orders not yet delivered or cancelled"
            />
          </div>

          <section className="reports-panel reports-table-panel">
            <div className="reports-table-wrap">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Order Number</th>
                    <th>Customer</th>
                    <th>Order Date</th>
                    <th>Expected Delivery</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="reports-empty">
                        No orders found for this period.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.orderNumber}</td>
                        <td>{order.customer.name}</td>
                        <td>{formatDate(order.orderDate)}</td>
                        <td>
                          {order.expectedDeliveryDate
                            ? formatDate(order.expectedDeliveryDate)
                            : "—"}
                        </td>
                        <td>
                          <span className={`report-status-badge ${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{currency(order.totalAmount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === "Customers" && (
        <>
          <div className="reports-section-heading">
            <div>
              <h2>Customer Reports</h2>
              <p>Customer registrations during the selected period.</p>
            </div>
          </div>

          <div className="reports-stat-grid">
            <StatCard
              label="Total Customers"
              value={String(customers.length)}
              icon={<Users size={20} />}
              description="All registered customers"
            />
            <StatCard
              label="New Customers"
              value={String(filteredCustomers.length)}
              icon={<Users size={20} />}
              description="Registered during this period"
            />
          </div>

          <section className="reports-panel reports-table-panel">
            <div className="reports-table-wrap">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Registration Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="reports-empty">
                        No new customers in this period.
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((customer) => (
                      <tr key={customer.id}>
                        <td>{customer.name}</td>
                        <td>{customer.phone}</td>
                        <td>{customer.email || "—"}</td>
                        <td>{formatDate(customer.createdAt)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === "Appointments" && (
        <>
          <div className="reports-section-heading">
            <div>
              <h2>Appointment Reports</h2>
              <p>Appointments scheduled during the selected period.</p>
            </div>
          </div>

          <div className="reports-stat-grid">
            <StatCard
              label="Total Appointments"
              value={String(filteredAppointments.length)}
              icon={<CalendarCheck size={20} />}
              description="Appointments in selected period"
            />
            <StatCard
              label="Completed"
              value={String(
                filteredAppointments.filter((item) => item.status === "Completed").length
              )}
              icon={<ClipboardList size={20} />}
              description="Completed appointments"
            />
            <StatCard
              label="Cancelled"
              value={String(
                filteredAppointments.filter((item) => item.status === "Cancelled").length
              )}
              icon={<CalendarDays size={20} />}
              description="Cancelled appointments"
            />
          </div>

          <section className="reports-panel reports-table-panel">
            <div className="reports-table-wrap">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Appointment Number</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="reports-empty">
                        No appointments found for this period.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((appointment) => (
                      <tr key={appointment.id}>
                        <td>{appointment.appointmentNumber}</td>
                        <td>{appointment.customer?.name || "—"}</td>
                        <td>{formatDate(appointment.appointmentDate)}</td>
                        <td>{appointment.appointmentType}</td>
                        <td>
                          <span className="report-status-badge">
                            {appointment.status}
                          </span>
                        </td>
                        <td>{appointment.reason || "—"}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === "Frames" && (
  <>
    <div className="reports-section-heading">
      <div>
        <h2>Frames Inventory Reports</h2>
        <p>
          Current frame stock, inventory valuation and low-stock overview.
        </p>
      </div>
    </div>

    <div className="reports-stat-grid">
      <StatCard
        label="Frame Models"
        value={String(frameReport.totalModels)}
        icon={<ShoppingBag size={20} />}
        description="Total registered frame models"
      />

      <StatCard
        label="Total Variants"
        value={String(frameReport.totalVariants)}
        icon={<ClipboardList size={20} />}
        description="Different colours and sizes"
      />

      <StatCard
        label="Physical Stock"
        value={String(frameReport.physicalStock)}
        icon={<ShoppingBag size={20} />}
        description="Total physical frame quantity"
      />

      <StatCard
        label="Available Stock"
        value={String(frameReport.availableStock)}
        icon={<TrendingUp size={20} />}
        description="Frames available for new orders"
      />

      <StatCard
        label="Reserved Stock"
        value={String(frameReport.reservedStock)}
        icon={<ClipboardList size={20} />}
        description="Frames reserved for orders"
      />

      <StatCard
        label="Low Stock Variants"
        value={String(frameReport.lowStockVariants.length)}
        icon={<Search size={20} />}
        description="At or below reorder level"
      />

      <StatCard
        label="Purchase Value"
        value={currency(frameReport.purchaseValue)}
        icon={<IndianRupee size={20} />}
        description="Physical stock at purchase prices"
      />

      <StatCard
        label="Selling Value"
        value={currency(frameReport.sellingValue)}
        icon={<IndianRupee size={20} />}
        description="Physical stock at selling prices"
      />
    </div>

    <section className="reports-panel reports-table-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Frame Stock Details</h3>
          <p>Quantity and pricing for every frame variant.</p>
        </div>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Model</th>
              <th>Colour</th>
              <th>Size</th>
              <th>Physical</th>
              <th>Reserved</th>
              <th>Available</th>
              <th>Reorder Level</th>
              <th>Purchase Price</th>
              <th>Selling Price</th>
            </tr>
          </thead>

          <tbody>
            {frameVariants.length === 0 ? (
              <tr>
                <td colSpan={10} className="reports-empty">
                  No frame variants found.
                </td>
              </tr>
            ) : (
              frameVariants.map((item) => (
                <tr key={item.id}>
                  <td>{item.brand}</td>
                  <td>{item.model}</td>
                  <td>{item.color}</td>
                  <td>{item.size}</td>
                  <td>{item.physicalQuantity}</td>
                  <td>{item.reservedQuantity}</td>
                  <td>
                    <strong>{item.availableQuantity}</strong>
                  </td>
                  <td>{item.reorderLevel}</td>
                  <td>{currency(item.purchasePrice)}</td>
                  <td>{currency(item.sellingPrice)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>

    <section className="reports-panel reports-table-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Low Stock Alerts</h3>
          <p>Frame variants that need stock attention.</p>
        </div>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Model</th>
              <th>Colour</th>
              <th>Size</th>
              <th>Available</th>
              <th>Reorder Level</th>
            </tr>
          </thead>

          <tbody>
            {frameReport.lowStockVariants.length === 0 ? (
              <tr>
                <td colSpan={6} className="reports-empty">
                  All frame variants have sufficient stock.
                </td>
              </tr>
            ) : (
              frameReport.lowStockVariants.map((item) => (
                <tr key={item.id}>
                  <td>{item.brand}</td>
                  <td>{item.model}</td>
                  <td>{item.color}</td>
                  <td>{item.size}</td>
                  <td>
                    <span className="report-status-badge">
                      {item.availableQuantity}
                    </span>
                  </td>
                  <td>{item.reorderLevel}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  </>
)}

{activeTab === "Laboratory" && (
  <>
    <div className="reports-section-heading">
      <div>
        <h2>Laboratory Reports</h2>
        <p>
          Laboratory job activity, completion status and charges.
          Jobs are grouped by their creation date.
        </p>
      </div>
    </div>

    <div className="reports-stat-grid">
      <StatCard
        label="Total Jobs"
        value={String(laboratoryReport.totalJobs)}
        icon={<ClipboardList size={20} />}
        description="Jobs created in selected period"
      />

      <StatCard
        label="Active Jobs"
        value={String(laboratoryReport.activeJobs)}
        icon={<RefreshCw size={20} />}
        description="Jobs not completed or cancelled"
      />

      <StatCard
        label="Completed Jobs"
        value={String(laboratoryReport.completedJobs)}
        icon={<CalendarCheck size={20} />}
        description="Successfully completed jobs"
      />

      <StatCard
        label="Cancelled Jobs"
        value={String(laboratoryReport.cancelledJobs)}
        icon={<Search size={20} />}
        description="Cancelled laboratory jobs"
      />

      <StatCard
        label="Total Lab Charges"
        value={currency(laboratoryReport.totalCharges)}
        icon={<IndianRupee size={20} />}
        description="Excluding cancelled jobs"
      />
    </div>

    <section className="reports-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Laboratory Job Status</h3>
          <p>Breakdown of jobs by their current status.</p>
        </div>
        <ClipboardList size={19} />
      </div>

      {laboratoryReport.statusCounts.map((item) => (
        <StatusRow
          key={item.status}
          label={item.status}
          count={item.count}
          total={laboratoryReport.totalJobs}
        />
      ))}
    </section>

    <section className="reports-panel reports-table-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Laboratory Job Details</h3>
          <p>Detailed list of laboratory jobs in this period.</p>
        </div>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Job Number</th>
              <th>Order Number</th>
              <th>Customer</th>
              <th>Laboratory</th>
              <th>Sent Date</th>
              <th>Expected Return</th>
              <th>Received Date</th>
              <th>Status</th>
              <th>Lab Charges</th>
            </tr>
          </thead>

          <tbody>
            {filteredLaboratoryJobs.length === 0 ? (
              <tr>
                <td colSpan={9} className="reports-empty">
                  No laboratory jobs found for this period.
                </td>
              </tr>
            ) : (
              filteredLaboratoryJobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.jobNumber}</td>
                  <td>{job.order?.orderNumber || "—"}</td>
                  <td>{job.order?.customer?.name || "—"}</td>
                  <td>{job.laboratory?.name || "—"}</td>
                  <td>
                    {job.sentDate ? formatDate(job.sentDate) : "—"}
                  </td>
                  <td>
                    {job.expectedReturnDate
                      ? formatDate(job.expectedReturnDate)
                      : "—"}
                  </td>
                  <td>
                    {job.receivedDate
                      ? formatDate(job.receivedDate)
                      : "—"}
                  </td>
                  <td>
                    <span
                      className={`report-status-badge ${job.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td>{currency(job.labCharges)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  </>
)}

{activeTab === "Lens Purchases" && (
  <>
    <div className="reports-section-heading">
      <div>
        <h2>Lens Purchase Reports</h2>
        <p>
          Lens purchasing activity, supplier bills and outstanding payments.
        </p>
      </div>
    </div>

    <div className="reports-stat-grid">
      <StatCard
        label="Total Purchases"
        value={String(lensPurchaseReport.totalPurchases)}
        icon={<ShoppingBag size={20} />}
        description="Purchases in selected period"
      />

      <StatCard
        label="Total Lens Quantity"
        value={String(lensPurchaseReport.totalQuantity)}
        icon={<ClipboardList size={20} />}
        description="Quantity excluding cancelled purchases"
      />

      <StatCard
        label="Purchase Value"
        value={currency(lensPurchaseReport.totalPurchaseCost)}
        icon={<IndianRupee size={20} />}
        description="Total purchase cost excluding cancelled purchases"
      />

      <StatCard
        label="Received Purchases"
        value={String(lensPurchaseReport.receivedPurchases)}
        icon={<CalendarCheck size={20} />}
        description="Received or completed purchases"
      />

      <StatCard
        label="Pending Purchases"
        value={String(lensPurchaseReport.pendingPurchases)}
        icon={<RefreshCw size={20} />}
        description="Not ordered, ordered or sent to lab"
      />
    </div>

    <section className="reports-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Purchase Status Breakdown</h3>
          <p>Lens purchases grouped by their current status.</p>
        </div>
        <ClipboardList size={19} />
      </div>

      {lensPurchaseReport.statusCounts.map((item) => (
        <StatusRow
          key={item.status}
          label={item.status}
          count={item.count}
          total={lensPurchaseReport.totalPurchases}
        />
      ))}
    </section>

    <section className="reports-panel reports-table-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Lens Purchase Details</h3>
          <p>Purchase records for the selected period.</p>
        </div>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Supplier</th>
              <th>Order Number</th>
              <th>Order Date</th>
              <th>Expected Arrival</th>
              <th>Received Date</th>
              <th>Quantity</th>
              <th>Unit Cost</th>
              <th>Total Cost</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredLensPurchases.length === 0 ? (
              <tr>
                <td colSpan={9} className="reports-empty">
                  No lens purchases found for this period.
                </td>
              </tr>
            ) : (
              filteredLensPurchases.map((purchase) => (
                <tr key={purchase.id}>
                  <td>{purchase.supplier?.name || "—"}</td>
                  <td>{purchase.order?.orderNumber || "—"}</td>
                 <td>
  {purchase.orderDate ? formatDate(purchase.orderDate) : "—"}
</td>
                  <td>
                    {purchase.expectedArrivalDate
                      ? formatDate(purchase.expectedArrivalDate)
                      : "—"}
                  </td>
                  <td>
                    {purchase.receivedDate
                      ? formatDate(purchase.receivedDate)
                      : "—"}
                  </td>
                  <td>{purchase.quantity}</td>
                  <td>{currency(purchase.unitCost)}</td>
                  <td>{currency(purchase.totalCost)}</td>
                  <td>
                    <span
                      className={`report-status-badge ${purchase.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {purchase.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>

    <div className="reports-section-heading">
      <div>
        <h2>Supplier Bills</h2>
        <p>Supplier billing and payment position for the selected period.</p>
      </div>
    </div>

    <div className="reports-stat-grid">
      <StatCard
        label="Supplier Bills"
        value={String(lensPurchaseReport.supplierBillCount)}
        icon={<ClipboardList size={20} />}
        description="Non-cancelled supplier bills"
      />

      <StatCard
        label="Total Billed"
        value={currency(lensPurchaseReport.supplierBillTotal)}
        icon={<IndianRupee size={20} />}
        description="Total supplier bill value"
      />

      <StatCard
        label="Amount Paid"
        value={currency(lensPurchaseReport.supplierBillPaid)}
        icon={<Wallet size={20} />}
        description="Payments recorded against supplier bills"
      />

      <StatCard
        label="Outstanding Balance"
        value={currency(lensPurchaseReport.supplierBillBalance)}
        icon={<TrendingUp size={20} />}
        description="Remaining supplier bill balance"
      />
    </div>

    <section className="reports-panel reports-table-panel">
      <div className="reports-panel-heading">
        <div>
          <h3>Supplier Bill Details</h3>
          <p>Bill amounts and outstanding balances.</p>
        </div>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Bill Date</th>
              <th>Status</th>
              <th>Total Amount</th>
              <th>Paid Amount</th>
              <th>Balance</th>
            </tr>
          </thead>

          <tbody>
            {filteredSupplierBills.length === 0 ? (
              <tr>
                <td colSpan={5} className="reports-empty">
                  No supplier bills found for this period.
                </td>
              </tr>
            ) : (
              filteredSupplierBills.map((bill) => (
                <tr key={bill.id}>
                  <td>{bill.billDate ? formatDate(bill.billDate) : "—"}</td>
                  <td>
                    <span className="report-status-badge">
                      {bill.status}
                    </span>
                  </td>
                  <td>{currency(bill.totalAmount)}</td>
                  <td>{currency(bill.paidAmount)}</td>
                  <td>{currency(bill.balanceAmount)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  </>
)}
    </div>
  );
}
