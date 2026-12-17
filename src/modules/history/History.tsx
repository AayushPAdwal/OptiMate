
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  FileText,
  Glasses,
  History as HistoryIcon,
  LoaderCircle,
  Receipt,
  RefreshCw,
  UserRound,
  Wallet,
} from "lucide-react";

import "./History.css";

type CustomerHistoryItem = {
  id: string;
  type:
    | "CUSTOMER"
    | "EXAMINATION"
    | "PRESCRIPTION"
    | "ORDER"
    | "BILL"
    | "PAYMENT";
  title: string;
  description: string;
  date: Date | string;
  amount?: number;
  status?: string;
  referenceId?: string;
};

type HistoryProps = {
  customerId: string;
};

type HistoryFilter =
  | "ALL"
  | "EXAMINATION"
  | "PRESCRIPTION"
  | "ORDER"
  | "BILL"
  | "PAYMENT";

const filters: { label: string; value: HistoryFilter }[] = [
  { label: "All Activity", value: "ALL" },
  { label: "Examinations", value: "EXAMINATION" },
  { label: "Prescriptions", value: "PRESCRIPTION" },
  { label: "Orders", value: "ORDER" },
  { label: "Bills", value: "BILL" },
  { label: "Payments", value: "PAYMENT" },
];

function getActivityIcon(type: CustomerHistoryItem["type"]) {
  switch (type) {
    case "CUSTOMER":
      return <UserRound size={18} />;

    case "EXAMINATION":
      return <Glasses size={18} />;

    case "PRESCRIPTION":
      return <FileText size={18} />;

    case "ORDER":
      return <Activity size={18} />;

    case "BILL":
      return <Receipt size={18} />;

    case "PAYMENT":
      return <Wallet size={18} />;

    default:
      return <HistoryIcon size={18} />;
  }
}

function formatDate(value: Date | string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatAmount(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function History({ customerId }: HistoryProps) {
  const [history, setHistory] = useState<CustomerHistoryItem[]>([]);
  const [filter, setFilter] = useState<HistoryFilter>("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadHistory() {
    if (!customerId) return;

    try {
      setLoading(true);
      setError("");

      const records =
        await window.historyAPI.getByCustomer(customerId);

      setHistory(records);
    } catch (err) {
      console.error("Failed to load customer history:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load customer history."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function fetchHistory() {
      try {
        setLoading(true);
        setError("");

        const records =
          await window.historyAPI.getByCustomer(customerId);

        if (active) {
          setHistory(records);
        }
      } catch (err) {
        console.error("Failed to load customer history:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load customer history."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchHistory();

    return () => {
      active = false;
    };
  }, [customerId]);

  const filteredHistory = useMemo(() => {
    if (filter === "ALL") return history;

    return history.filter((item) => item.type === filter);
  }, [history, filter]);

  const activityCount = history.length;

  return (
    <div className="customer-history">
      <div className="customer-history-header">
        <div>
          <h3>Customer Activity History</h3>
          <p>
            A chronological record of this customer's activity.
          </p>
        </div>

        <button
          type="button"
          className="customer-history-refresh"
          onClick={loadHistory}
          disabled={loading}
          title="Refresh history"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="customer-history-summary">
        <div className="customer-history-summary-icon">
          <HistoryIcon size={21} />
        </div>

        <div>
          <strong>{activityCount}</strong>
          <span>Total activity records</span>
        </div>
      </div>

      <div className="customer-history-filters">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            className={
              filter === item.value
                ? "customer-history-filter active"
                : "customer-history-filter"
            }
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="customer-history-state">
          <LoaderCircle className="customer-history-spinner" size={26} />
          <p>Loading customer history...</p>
        </div>
      ) : error ? (
        <div className="customer-history-state error">
          <p>{error}</p>
          <button type="button" onClick={loadHistory}>
            Try Again
          </button>
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="customer-history-state">
          <CalendarDays size={30} />
          <h4>No activity found</h4>
          <p>
            {filter === "ALL"
              ? "Activity will appear here as this customer uses the shop."
              : "There are no records in this category yet."}
          </p>
        </div>
      ) : (
        <div className="customer-history-timeline">
          {filteredHistory.map((item) => (
            <div className="customer-history-item" key={item.id}>
              <div
                className={`customer-history-item-icon ${item.type.toLowerCase()}`}
              >
                {getActivityIcon(item.type)}
              </div>

              <div className="customer-history-item-content">
                <div className="customer-history-item-top">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  {typeof item.amount === "number" && (
                    <strong className="customer-history-amount">
                      {formatAmount(item.amount)}
                    </strong>
                  )}
                </div>

                <div className="customer-history-item-meta">
                  <span>
                    <CalendarDays size={13} />
                    {formatDate(item.date)}
                  </span>

                  {item.status && (
                    <span className="customer-history-status">
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
