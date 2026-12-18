
import {
  LayoutDashboard,
  Users,
  Eye,
  CalendarDays,
  Glasses,
  Package,
  ShoppingCart,
  ClipboardList,
  FlaskConical,
  Wallet,
  ChartNoAxesCombined,
  Settings as SettingsIcon,
  Bell,
  Search,
  Menu,
} from "lucide-react";

import "./App.css";
import { useState } from "react";
import Customers from "./Customers";
import Frames from "./inventory/frames/Frames";
import Dashboard from "./sidebar-modules/dashboard/Dashboard";
import Settings from "./sidebar-modules/settings/Settings";
import SpectacleOrders from "./sidebar-modules/spectacle-orders/SpectacleOrders";
import Billing from "./sidebar-modules/billing/Billing";

const menu = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Customers", icon: Users },
  { title: "Spectacle Orders", icon: ClipboardList },
  { title: "Billing", icon: ShoppingCart },
  { title: "Frames", icon: Glasses },
  { title: "Lens Inventory", icon: Package },
  { title: "Appointments", icon: CalendarDays },
  { title: "Laboratory", icon: FlaskConical },
  { title: "Expenses", icon: Wallet },
  { title: "Reports", icon: ChartNoAxesCombined },
  { title: "Settings", icon: SettingsIcon },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [openCustomerId, setOpenCustomerId] = useState<string | null>(null);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Eye size={25} />
          </div>
          <div>
            <h2>OptiMate</h2>
            <span>OPTICAL MANAGEMENT</span>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav className="navigation">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`nav-item ${
                  activePage === item.title ? "active" : ""
                }`}
                onClick={() => {
  setOpenCustomerId(null);
  setActivePage(item.title);
}}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="owner-avatar">O</div>
          <div>
            <strong>Shop Owner</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="welcome">
            <button className="mobile-menu">
              <Menu />
            </button>

            <div>
              <h2>{activePage}</h2>
              <p>
                {activePage === "Dashboard"
                  ? "Welcome back! Here's your shop overview."
                  : `Manage your ${activePage.toLowerCase()} information.`}
              </p>
            </div>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search anything..." />
            </div>

            <button className="notification">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="profile">O</div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <Dashboard onNavigate={setActivePage} />
        ) : activePage === "Customers" ? (
  <Customers openCustomerId={openCustomerId} />

  ) : activePage === "Spectacle Orders" ? (
  <SpectacleOrders
    onOpenCustomer={(customerId) => {
      setOpenCustomerId(customerId);
      setActivePage("Customers");
    }}
  />
) : activePage === "Billing" ? (
  <Billing
    onOpenCustomer={(customerId) => {
      setOpenCustomerId(customerId);
      setActivePage("Customers");
    }}
  />
        ) : activePage === "Frames" ? (
          <Frames />
        ) : activePage === "Settings" ? (
          <Settings />
        ) : (
          <section className="dashboard">
            <div className="page-heading">
              <div>
                <h1>{activePage}</h1>
                <p>This module is coming soon.</p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
