
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  Pencil,
  ClipboardList,
  UserRound,
  CalendarDays,
  ChevronUp,
} from "lucide-react";

import "./SpectacleOrders.css";
import OrderForm from "../../modules/orders/OrderForm";

type Order = Awaited<
  ReturnType<typeof window.orderAPI.getAll>
>[number];

type SpectacleOrdersProps = {
  onOpenCustomer: (customerId: string) => void;
};

const ORDER_STATUSES = [
  "Pending",
  "In Progress",
  "Ready",
  "Delivered",
  "Cancelled",
];

const formatCurrency = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (value: Date | string | null) => {
  if (!value) return "Not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not set";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status: string) =>
  status.toLowerCase().replace(/\s+/g, "-");

function SpectacleOrders({
  onOpenCustomer,
}: SpectacleOrdersProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  const loadOrders = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const result = await window.orderAPI.getAll();
      setOrders(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load spectacle orders."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const searchableText = [
        order.orderNumber,
        order.customer.name,
        order.customer.phone,
        ...order.items.flatMap((item) => [
          item.frameBrand,
          item.frameModel,
          item.frameColor,
          item.lensBrand,
          item.lensType,
        ]),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const statusCounts = useMemo(() => {
    return {
      All: orders.length,
      Pending: orders.filter((order) => order.status === "Pending").length,
      "In Progress": orders.filter(
        (order) => order.status === "In Progress"
      ).length,
      Ready: orders.filter((order) => order.status === "Ready").length,
      Delivered: orders.filter(
        (order) => order.status === "Delivered"
      ).length,
      Cancelled: orders.filter(
        (order) => order.status === "Cancelled"
      ).length,
    };
  }, [orders]);

  const handleStatusChange = async (
  orderId: string,
  status: string
) => {
  const currentOrder = orders.find((order) => order.id === orderId);

  if (!currentOrder) return;

  const previousStatus = currentOrder.status;

  try {
    setUpdatingStatus(orderId);
    setError("");
    setNotice("");

    // Update the order status first.
    await window.orderAPI.updateStatus({
      id: orderId,
      status,
    });

    await loadOrders(true);

    // Send a WhatsApp notification only on a new Ready transition.
    if (status === "Ready" && previousStatus !== "Ready") {
      const phone = currentOrder.customer.phone?.trim();

      if (!phone) {
        setNotice(
          "Order marked Ready, but the customer has no phone number."
        );
        return;
      }

      try {
        const shopProfile = await window.shopProfileAPI.get();
        const shopName = shopProfile?.shopName || "Ganesh Optician";

        const message = `Hello ${currentOrder.customer.name},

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
          "Order was marked Ready, but WhatsApp could not be opened. You can contact the customer manually."
        );
      }
    }
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to update order status."
    );
  } finally {
    setUpdatingStatus(null);
  }
};

  if (editingOrder) {
    return (
      <OrderForm
        customerId={editingOrder.customerId}
        order={editingOrder}
        onCancel={() => setEditingOrder(null)}
        onCreated={() => {
          setEditingOrder(null);
          void loadOrders(true);
        }}
      />
    );
  }

  return (
    <section className="spectacle-orders-page">
      <div className="spectacle-orders-heading">
        <div>
          <h1>Spectacle Orders</h1>
          <p>View and manage spectacle orders across all customers.</p>
        </div>

        <button
          className="spectacle-orders-refresh"
          onClick={() => void loadOrders(true)}
          disabled={refreshing || loading}
        >
          <RefreshCw
            size={17}
            className={refreshing ? "orders-refresh-spinner" : ""}
          />
          Refresh
        </button>
      </div>

      {error && (
        <div className="spectacle-orders-error">
          {error}
        </div>
      )}

      {notice && (
  <div className="spectacle-orders-notice">
    {notice}
  </div>
)}

      <div className="spectacle-orders-stats">
        <div className="spectacle-orders-stat">
          <span>Total Orders</span>
          <strong>{statusCounts.All}</strong>
        </div>

        <div className="spectacle-orders-stat">
          <span>Pending</span>
          <strong>{statusCounts.Pending}</strong>
        </div>

        <div className="spectacle-orders-stat">
          <span>In Progress</span>
          <strong>{statusCounts["In Progress"]}</strong>
        </div>

        <div className="spectacle-orders-stat">
          <span>Ready</span>
          <strong>{statusCounts.Ready}</strong>
        </div>
      </div>

      <div className="spectacle-orders-toolbar">
        <div className="spectacle-orders-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search order number, customer, phone, frame or lens..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="spectacle-orders-filter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses ({statusCounts.All})</option>

          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status} ({statusCounts[status as keyof typeof statusCounts]})
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="spectacle-orders-message">
          Loading spectacle orders...
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="spectacle-orders-empty">
          <ClipboardList size={38} />
          <h3>No orders found</h3>
          <p>
            {orders.length === 0
              ? "Spectacle orders will appear here when they are created from customer profiles."
              : "Try changing your search or status filter."}
          </p>
        </div>
      ) : (
        <div className="spectacle-orders-table-wrapper">
          <table className="spectacle-orders-table">
            <thead>
              <tr>
                <th>Order Details</th>
                <th>Customer</th>
                <th>Order Date</th>
                <th>Expected Delivery</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <>
                  <tr key={order.id}>
                    <td>
                      <div className="orders-primary-text">
                        {order.orderNumber}
                      </div>
                      <div className="orders-secondary-text">
                        {order.items.length} item(s)
                      </div>
                    </td>

                    <td>
                      <div className="orders-customer-name">
                        {order.customer.name}
                      </div>
                      <div className="orders-secondary-text">
                        {order.customer.phone}
                      </div>
                    </td>

                    <td>{formatDate(order.orderDate)}</td>

                    <td>
                      <div className="orders-date-cell">
                        <CalendarDays size={15} />
                        {formatDate(order.expectedDeliveryDate)}
                      </div>
                    </td>

                    <td>
                      <div className="orders-amount">
                        {formatCurrency(order.totalAmount)}
                      </div>
                      <div className="orders-secondary-text">
                        Advance: {formatCurrency(order.advanceAmount)}
                      </div>
                    </td>

                    <td>
                      <select
                        className={`orders-status-select status-${getStatusClass(
                          order.status
                        )}`}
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
                    </td>

                    <td>
                      <div className="orders-action-buttons">
                        <button
                          title="View order details"
                          onClick={() =>
                            setExpandedOrder(
                              expandedOrder === order.id ? null : order.id
                            )
                          }
                        >
                          {expandedOrder === order.id ? (
                            <ChevronUp size={17} />
                          ) : (
                            <Eye size={17} />
                          )}
                        </button>

                        <button
                          title="Edit order"
                          onClick={() => setEditingOrder(order)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Open customer profile"
                          onClick={() =>
                            onOpenCustomer(order.customerId)
                          }
                        >
                          <UserRound size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {expandedOrder === order.id && (
                    <tr key={`${order.id}-details`}>
                      <td colSpan={7}>
                        <div className="orders-expanded-details">
                          <div className="orders-expanded-heading">
                            <h3>Order Items</h3>
                            <span>{order.orderNumber}</span>
                          </div>

                          {order.items.map((item, index) => (
                            <div
                              className="orders-expanded-item"
                              key={item.id}
                            >
                              <div>
                                <strong>Item {index + 1}</strong>
                                <p>
                                  {[
                                    item.frameBrand,
                                    item.frameModel,
                                    item.frameColor,
                                  ]
                                    .filter(Boolean)
                                    .join(" ") || "No frame details"}
                                </p>
                              </div>

                              <div>
                                <strong>Lens</strong>
                                <p>
                                  {[
                                    item.lensBrand,
                                    item.lensType,
                                    item.lensIndex,
                                    item.lensCoating,
                                  ]
                                    .filter(Boolean)
                                    .join(" / ") || "No lens details"}
                                </p>
                              </div>

                              <div>
                                <strong>Quantity</strong>
                                <p>{item.quantity}</p>
                              </div>

                              <div>
                                <strong>Item Total</strong>
                                <p>{formatCurrency(item.totalPrice)}</p>
                              </div>
                            </div>
                          ))}

                          <div className="orders-expanded-summary">
                            <div>
                              <span>Subtotal</span>
                              <strong>
                                {formatCurrency(order.subtotal)}
                              </strong>
                            </div>

                            <div>
                              <span>Discount</span>
                              <strong>
                                {formatCurrency(order.discount)}
                              </strong>
                            </div>

                            <div>
                              <span>Tax</span>
                              <strong>
                                {formatCurrency(order.taxAmount)}
                              </strong>
                            </div>

                            <div>
                              <span>Grand Total</span>
                              <strong>
                                {formatCurrency(order.totalAmount)}
                              </strong>
                            </div>

                            <div>
                              <span>Advance Received</span>
                              <strong>
                                {formatCurrency(order.advanceAmount)}
                              </strong>
                            </div>
                          </div>

                          {order.expectedDeliveryDate && (
                            <p className="orders-expanded-delivery">
                              <CalendarDays size={15} />
                              Expected delivery:{" "}
                              {formatDate(order.expectedDeliveryDate)}
                            </p>
                          )}

                          {order.notes && (
                            <p className="orders-expanded-notes">
                              <strong>Notes:</strong> {order.notes}
                            </p>
                          )}

                          <button
                            className="orders-open-customer"
                            onClick={() =>
                              onOpenCustomer(order.customerId)
                            }
                          >
                            <UserRound size={16} />
                            Open Customer Profile
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="spectacle-orders-footer">
        Showing {filteredOrders.length} of {orders.length} orders
      </div>
    </section>
  );
}

export default SpectacleOrders;
