
import { Fragment, useCallback, useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  ClipboardList,
  IndianRupee,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronUp,
  Pencil
} from "lucide-react";

import "./Orders.css";
import OrderForm from "./OrderForm";

type OrdersProps = {
  customerId: string;
};

type Order = Awaited<
  ReturnType<typeof window.orderAPI.getByCustomer>
>[number];

const ORDER_STATUSES = [
  "Pending",
  "In Progress",
  "Ready",
  "Delivered",
  "Cancelled",
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(value: Date | string | null) {
  if (!value) return "Not scheduled";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status: string) {
  switch (status) {
    case "Pending":
      return "pending";
    case "In Progress":
      return "in-progress";
    case "Ready":
      return "ready";
    case "Delivered":
      return "delivered";
    case "Cancelled":
      return "cancelled";
    default:
      return "pending";
  }
}

function Orders({ customerId }: OrdersProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await window.orderAPI.getByCustomer(customerId);
      setOrders(result);
    } catch (err) {
      console.error("Failed to load orders:", err);
      setError("Unable to load customer orders.");
    } finally {
      setLoading(false);
    }
  }, [customerId]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const filteredOrders = orders.filter((order) => {
  const term = search.toLowerCase().trim();

  return (
    order.orderNumber.toLowerCase().includes(term) ||
    order.status.toLowerCase().includes(term) ||
    order.items.some(
      (item) =>
        (item.frameBrand ?? "").toLowerCase().includes(term) ||
        (item.frameModel ?? "").toLowerCase().includes(term) ||
        (item.lensBrand ?? "").toLowerCase().includes(term)
    )
  );
});

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending" || order.status === "In Progress"
  ).length;

  const readyOrders = orders.filter(
    (order) => order.status === "Ready"
  ).length;

  const totalBusiness = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.totalAmount, 0);

  
async function handleStatusChange(orderId: string, status: string) {
  const currentOrder = orders.find((order) => order.id === orderId);

  if (!currentOrder) return;

  const previousStatus = currentOrder.status;

  try {
    setUpdatingStatus(orderId);
    setError("");
    setNotice("");

    await window.orderAPI.updateStatus({
      id: orderId,
      status,
    });

    await loadOrders();

    // Notify customer only when the order newly becomes Ready.
   if (status === "Ready" && previousStatus !== "Ready") {
  try {
    // Retrieve the customer using the order's customerId.
    const customers = await window.customerAPI.getAll();

    const customer = customers.find(
      (item) => item.id === currentOrder.customerId
    );

    if (!customer) {
      setNotice(
        "Order marked Ready, but customer details could not be found."
      );
      return;
    }

    const phone = customer.phone?.trim();

    if (!phone) {
      setNotice(
        "Order marked Ready, but the customer has no phone number."
      );
      return;
    }

    const shopProfile = await window.shopProfileAPI.get();
    const shopName = shopProfile?.shopName || "Ganesh Optician";

    const message = `Hello ${customer.name},

Good news! Your spectacles are ready for collection from ${shopName}.

Order Number: ${currentOrder.orderNumber}

Please visit our shop to collect your spectacles.

Thank you for choosing ${shopName}!`;

    await window.billingAPI.openWhatsApp({
      phone,
      message,
    });

    setNotice(
      "Order marked Ready. WhatsApp opened with the collection message. Please review and send it."
    );
  } catch (whatsappError) {
    console.error("Failed to open WhatsApp:", whatsappError);

    setError(
      "Order was marked Ready, but WhatsApp could not be opened. Please contact the customer manually."
    );
  }
}
  } catch (err) {
    console.error("Failed to update order status:", err);
    setError("Unable to update order status.");
  } finally {
    setUpdatingStatus(null);
  }
}


  async function handleDelete(order: Order) {
    const confirmed = window.confirm(
      `Delete order ${order.orderNumber}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await window.orderAPI.delete(order.id);

      if (expandedOrder === order.id) {
        setExpandedOrder(null);
      }

      await loadOrders();
    } catch (err) {
      console.error("Failed to delete order:", err);
      alert("Unable to delete this order.");
    }
  }
if (showOrderForm || editingOrder) {
  return (
    <div className="orders-module">
      <OrderForm
        customerId={customerId}
        order={editingOrder ?? undefined}
        onCancel={() => {
          setShowOrderForm(false);
          setEditingOrder(null);
        }}
        onCreated={() => {
          setShowOrderForm(false);
          setEditingOrder(null);
          void loadOrders();
        }}
      />
    </div>
  );
}
  return (
    <div className="orders-module">

      {/* HEADER */}
      <div className="orders-heading">
        <div>
          <h2>Customer Orders</h2>
          <p>Manage spectacle and laboratory orders for this customer.</p>
        </div>

       <button
  type="button"
  className="orders-primary-btn"
  onClick={() => {
    setEditingOrder(null);
    setShowOrderForm(true);
  }}
>
  <Plus size={18} />
  New Order
</button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="orders-summary-grid">

        <div className="orders-summary-card">
          <div className="orders-summary-icon blue">
            <ClipboardList size={21} />
          </div>
          <div>
            <span>Total Orders</span>
            <h3>{totalOrders}</h3>
          </div>
        </div>

        <div className="orders-summary-card">
          <div className="orders-summary-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Active Orders</span>
            <h3>{pendingOrders}</h3>
          </div>
        </div>

        <div className="orders-summary-card">
          <div className="orders-summary-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Ready for Delivery</span>
            <h3>{readyOrders}</h3>
          </div>
        </div>

        <div className="orders-summary-card">
          <div className="orders-summary-icon purple">
            <IndianRupee size={21} />
          </div>
          <div>
            <span>Total Order Value</span>
            <h3>{formatCurrency(totalBusiness)}</h3>
          </div>
        </div>

      </div>

      {/* ORDER TABLE */}
      <div className="orders-table-panel">

        <div className="orders-table-heading">
          <div>
            <h3>All Orders</h3>
            <p>View and manage this customer's orders.</p>
          </div>

          <div className="orders-table-actions">

            <div className="orders-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search order or frame..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <button
              type="button"
              className="orders-refresh-btn"
              onClick={() => void loadOrders()}
              disabled={loading}
              title="Refresh orders"
            >
              <RefreshCw size={17} />
            </button>

          </div>
        </div>

        {error && (
          <div className="orders-error">
            <AlertCircle size={18} />
            <span>{error}</span>
            <button type="button" onClick={() => void loadOrders()}>
              Retry
            </button>
          </div>
        )}

        {notice && (
  <div className="orders-notice">
    {notice}
  </div>
)}

        <div className="orders-table-scroll">
          <table className="orders-table">

            <thead>
              <tr>
                <th>Order Number</th>
                <th>Order Date</th>
                <th>Expected Delivery</th>
                <th>Items</th>
                <th>Order Amount</th>
                <th>Advance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan={8}>
                    <div className="orders-empty">
                      Loading orders...
                    </div>
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="orders-empty">
                      <ClipboardList size={40} />

                      <strong>
                        {search
                          ? "No matching orders found"
                          : "No orders yet"}
                      </strong>

                      <span>
                        {search
                          ? "Try searching with another order number or item."
                          : "Create a new order to get started."}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
  <Fragment key={order.id}>
                    <tr key={order.id}>

                      <td>
                        <strong className="orders-number">
                          {order.orderNumber}
                        </strong>
                      </td>

                      <td>{formatDate(order.orderDate)}</td>

                      <td>
                        {formatDate(order.expectedDeliveryDate)}
                      </td>

                      <td>
                        {order.items.length} item(s)
                      </td>

                      <td>
                        <strong>
                          {formatCurrency(order.totalAmount)}
                        </strong>
                      </td>

                      <td>
                        {formatCurrency(order.advanceAmount)}
                      </td>

                      <td>
                        <div className="orders-status-control">
                          <span
                            className={`orders-status ${getStatusClass(order.status)}`}
                          >
                            {order.status}
                          </span>

                          <select
                            aria-label={`Update status for ${order.orderNumber}`}
                            value={order.status}
                            disabled={updatingStatus === order.id}
                            onChange={(event) =>
                              void handleStatusChange(
                                order.id,
                                event.target.value
                              )
                            }
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>

                      <td>
                        <div className="orders-row-actions">
<button
  type="button"
  title="Edit order"
  className="orders-view-btn"
  onClick={() => {
    setEditingOrder(order);
    setShowOrderForm(false);
  }}
>
  <Pencil size={17} />
</button>
                          <button
                            type="button"
                            title="View order items"
                            className="orders-view-btn"
                            onClick={() =>
                              setExpandedOrder(
                                expandedOrder === order.id
                                  ? null
                                  : order.id
                              )
                            }
                          >
                            {expandedOrder === order.id ? (
                              <ChevronUp size={17} />
                            ) : (
                              <Eye size={17} />
                            )}
                          </button>

                          {order.status === "Cancelled" && (
  <button
    type="button"
    title="Delete cancelled order"
    className="orders-delete-btn"
    onClick={() => void handleDelete(order)}
  >
    <Trash2 size={17} />
  </button>
)}

                        </div>
                      </td>

                    </tr>

                    {expandedOrder === order.id && (
                      <tr key={`${order.id}-details`}>
                        <td colSpan={8}>
                          <div className="orders-expanded-details">
                            <h4>Order Items</h4>

                            <div className="orders-items-grid">
                              {order.items.map((item) => (
                                <div
                                  className="orders-item-card"
                                  key={item.id}
                                >
                                  <strong>
                                    {item.frameBrand || "Frame not specified"}
                                  </strong>

                                  <span>
                                    Model: {item.frameModel || "—"}
                                  </span>

                                  <span>
                                    Lens: {item.lensBrand || "—"}
                                  </span>

                                  <span>
                                    Lens Type: {item.lensType || "—"}
                                  </span>

                                  <span>
                                    Quantity: {item.quantity}
                                  </span>

                                  <strong>
                                    {formatCurrency(item.totalPrice)}
                                  </strong>
                                </div>
                              ))}
                            </div>

                            {order.notes && (
                              <p className="orders-notes">
                                <strong>Notes:</strong> {order.notes}
                              </p>
                            )}

                          </div>
                        </td>
                      </tr>
                    )}
                   </Fragment>
))
              )}

            </tbody>
          </table>
        </div>

        <div className="orders-table-footer">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>

      </div>
    </div>
  );
}

export default Orders;
