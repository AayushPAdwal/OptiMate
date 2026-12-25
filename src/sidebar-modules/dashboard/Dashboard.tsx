
import { useEffect, useState } from "react";
import {
  Users,
  Clock,
  IndianRupee,
  TrendingUp,
  Plus,
  ShoppingCart,
  CalendarDays,
  ChartNoAxesCombined,
  Package,
  RefreshCw,
  Wallet,
} from "lucide-react";
import "./Dashboard.css";

type DashboardProps = {
  onNavigate: (page: string) => void;
};

type DashboardData = Awaited<
  ReturnType<typeof window.dashboardAPI.getData>
>;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getRangeLabel = (range?: string) => {
  switch (range) {
    case "TODAY":
      return "Today";

    case "THIS_WEEK":
      return "This Week";

    case "THIS_MONTH":
      return "This Month";

    case "THIS_YEAR":
      return "This Year";

    default:
      return "This Month";
  }
};

function Dashboard({ onNavigate }: DashboardProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await window.dashboardAPI.getData();



setData(result);
    } catch (err) {
  console.error("Dashboard loading error:", err);

  setError(
    err instanceof Error
      ? err.message
      : "Unable to load dashboard data."
  );
} finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const rangeLabel = getRangeLabel(data?.dashboardDateRange);

  const stats = [
    {
      title: `Sales (${rangeLabel})`,
      value: formatCurrency(data?.summary.selectedPeriodSales ?? 0),
      note: `Payments received ${rangeLabel.toLowerCase()}`,
      icon: IndianRupee,
    },
    {
  title: `New Customers (${rangeLabel})`,
  value: String(data?.summary.newCustomers ?? 0),
  note: `Customers added ${rangeLabel.toLowerCase()}`,
  icon: Users,
},
    {
      title: "Pending Orders",
      value: String(data?.summary.pendingOrders ?? 0),
      note: "Orders to complete",
      icon: Clock,
    },
    {
      title: "Pending Bills",
      value: formatCurrency(data?.summary.pendingBillBalance ?? 0),
      note: `${data?.summary.pendingBillsCount ?? 0} bills with balance`,
      icon: Wallet,
    },
  ];

  const maxSales = Math.max(
    ...(data?.salesOverview.map((day) => day.amount) ?? [0]),
    1
  );

  const chartDescription =
    data?.dashboardDateRange === "TODAY"
      ? "Payments received today"
      : data?.dashboardDateRange === "THIS_WEEK"
        ? "Daily payments received this week"
        : data?.dashboardDateRange === "THIS_YEAR"
          ? "Monthly payments received this year"
          : "Daily payments received this month";

  return (
    <section className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Shop Overview</h1>
          <p>Monitor your optical business at a glance.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => onNavigate("Customers")}
        >
          <Plus size={18} />
          New Customer
        </button>
      </div>

      {error && (
        <div className="dashboard-error">
          <span>{error}</span>
          <button onClick={loadDashboard}>
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>
                <div className="stat-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h2>{loading ? "..." : stat.value}</h2>

              <p>{stat.note}</p>
            </div>
          );
        })}
      </div>

      <div className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Sales Overview</h3>
              <p>{chartDescription}</p>
            </div>
            <TrendingUp size={23} color="#16a085" />
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Loading sales data...
            </div>
          ) : data?.salesOverview.some((day) => day.amount > 0) ? (
            <div className="sales-chart">
              {data.salesOverview.map((day) => (
                <div className="sales-day" key={day.date}>
                  <span className="sales-amount">
                    {day.amount > 0
                      ? formatCurrency(day.amount)
                      : ""}
                  </span>

                  <div className="sales-bar-area">
                    <div
                      className="sales-bar"
                      style={{
                        height: `${Math.max(
                          (day.amount / maxSales) * 100,
                          day.amount > 0 ? 5 : 0
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="sales-label">{day.label}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-chart">
              <ChartNoAxesCombined size={45} />
              <strong>No sales data available</strong>
              <span>
                Payments received will appear here.
              </span>
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used features</p>
            </div>
          </div>

          <div className="quick-actions">
            <button onClick={() => onNavigate("Customers")}>
              <Plus /> Add Customer
            </button>

            <button onClick={() => onNavigate("Appointments")}>
              <CalendarDays /> Book Appointment
            </button>

            <button onClick={() => onNavigate("Billing")}>
              <ShoppingCart /> Create New Bill
            </button>

            <button onClick={() => onNavigate("Spectacle Orders")}>
              <Package /> View Orders
            </button>
          </div>
        </div>
      </div>

      <div className="content-grid dashboard-bottom-grid">
        <div className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Orders</h3>
              <p>Your latest spectacle orders</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Loading orders...
            </div>
          ) : data?.recentOrders.length ? (
            <div className="dashboard-table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {data.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.orderNumber}</td>
                      <td>
                        <strong>{order.customer.name}</strong>
                        <span className="table-subtext">
                          {order.customer.phone}
                        </span>
                      </td>
                      <td>{formatDate(order.orderDate)}</td>
                      <td>{formatCurrency(order.total)}</td>
                      <td>
                        <span className="order-status">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-activity">
              No orders have been created yet.
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Low Stock Frames</h3>
              <p>Frames that need restocking</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Loading inventory...
            </div>
          ) : data?.lowStockFrames.length ? (
            <div className="low-stock-list">
              {data.lowStockFrames.map((frame) => (
                <div className="low-stock-item" key={frame.id}>
                  <div className="low-stock-icon">
                    <Package size={19} />
                  </div>

                  <div className="low-stock-details">
                    <strong>
                      {frame.brand} {frame.model}
                    </strong>
                    <span>
                      {frame.color} · Size {frame.size}
                    </span>
                  </div>

                  <div className="stock-quantity">
                    <strong>{frame.availableQuantity}</strong>
                    <span>Available</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-activity">
              No low-stock frames. Inventory looks good!
            </div>
          )}
        </div>
      </div>

      <footer>
        OptiMate Optical Management System © 2026
        <span>Version 1.0.0</span>
      </footer>
    </section>
  );
}

export default Dashboard;
