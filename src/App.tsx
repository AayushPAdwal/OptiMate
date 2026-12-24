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
  ChartNoAxesCombined,
  Settings as SettingsIcon,
  Bell,
  Search,
  Menu,
  LogOut,
  LockKeyhole,
} from "lucide-react";

import "./App.css";
import "./Auth.css";

import { useEffect, useState, type FormEvent } from "react";

import Customers from "./Customers";
import Dashboard from "./sidebar-modules/dashboard/Dashboard";
import Settings from "./sidebar-modules/settings/Settings";
import SpectacleOrders from "./sidebar-modules/spectacle-orders/SpectacleOrders";
import Billing from "./sidebar-modules/billing/Billing";
import Appointments from "./sidebar-modules/appointments/Appointments";
import Laboratory from "./sidebar-modules/laboratory/Laboratory";
import LensPurchase from "./sidebar-modules/lens-purchase/LensPurchase";
import Reports from "./sidebar-modules/reports/Reports";
import Frames from "./sidebar-modules/frames/Frames";

const menu = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Customers", icon: Users },
  { title: "Spectacle Orders", icon: ClipboardList },
  { title: "Lens Purchase", icon: Package },
  { title: "Laboratory", icon: FlaskConical },
  { title: "Billing", icon: ShoppingCart },
  { title: "Frames", icon: Glasses },
  { title: "Appointments", icon: CalendarDays },
  { title: "Reports", icon: ChartNoAxesCombined },
  { title: "Settings", icon: SettingsIcon },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [openCustomerId, setOpenCustomerId] = useState<string | null>(null);
  const [shopLogo, setShopLogo] = useState<string | null>(null);
  const [shopName, setShopName] = useState("Shop Name");
 // Load saved Shop Profile details
useEffect(() => {
  const loadShopProfile = async () => {
    try {
      const profile = await window.shopProfileAPI.get();

      setShopLogo(profile?.logoDataUrl || null);
      setShopName(profile?.shopName?.trim() || "Shop Name");
    } catch (error) {
      console.error("Unable to load shop profile:", error);
      setShopLogo(null);
      setShopName("Shop Name");
    }
  };

  loadShopProfile();
}, [activePage]);



  // Authentication state
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  // Login/setup form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);
// Account recovery state
const [authView, setAuthView] = useState<
  "login" | "forgotUsername" | "forgotPassword" | "showRecoveryCode"
>("login");

const [recoveryCode, setRecoveryCode] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmNewPassword, setConfirmNewPassword] = useState("");
const [recoveredUsername, setRecoveredUsername] = useState("");
const [replacementRecoveryCode, setReplacementRecoveryCode] = useState("");


  // Check authentication when OptiMate starts
  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const status = await window.authAPI.getStatus();

        setSetupRequired(status.setupRequired);
        setAuthenticated(status.authenticated);
      } catch (error) {
        console.error("Authentication status error:", error);

        setAuthError(
          error instanceof Error
            ? error.message
            : "Unable to check authentication status."
        );
      } finally {
        setCheckingAuth(false);
      }
    };

    checkAuthentication();
  }, []);

  // Handle administrator setup or login
  const handleAuthentication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setAuthError("");

    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
      setAuthError("Please enter your username and password.");
      return;
    }

    if (setupRequired && password.length < 8) {
      setAuthError("Password must contain at least 8 characters.");
      return;
    }

    if (setupRequired && password !== confirmPassword) {
      setAuthError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);

      if (setupRequired) {
        await window.authAPI.setup({
          username: cleanUsername,
          password,
        });
      } else {
        await window.authAPI.login({
          username: cleanUsername,
          password,
        });
      }

      setAuthenticated(true);
setSetupRequired(false);
setPassword("");
setConfirmPassword("");
setAuthError("");
    } catch (error) {
      console.error("Authentication error:", error);

      setAuthError(
        error instanceof Error
          ? error.message
          : "Authentication failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Logout administrator
  const handleLogout = async () => {
    try {
      await window.authAPI.logout();

      setAuthenticated(false);
      setPassword("");
      setConfirmPassword("");
      setUsername("");
      setAuthError("");
      setActivePage("Dashboard");
      setOpenCustomerId(null);
    } catch (error) {
      console.error("Logout error:", error);

      setAuthError(
        error instanceof Error ? error.message : "Unable to log out."
      );
    }
  };

  // Manually lock OptiMate


  // Recover administrator username
const handleForgotUsername = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setAuthError("");

  try {
    setSubmitting(true);

    const result = await window.authAPI.forgotUsername({
      recoveryCode,
    });

    setRecoveredUsername(result.username);
  } catch (error) {
    setAuthError(
      error instanceof Error
        ? error.message
        : "Unable to recover username."
    );
  } finally {
    setSubmitting(false);
  }
};

// Reset forgotten administrator password
const handleResetPassword = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setAuthError("");

  if (newPassword.length < 8) {
    setAuthError("Password must contain at least 8 characters.");
    return;
  }

  if (newPassword !== confirmNewPassword) {
    setAuthError("Passwords do not match.");
    return;
  }

  try {
    setSubmitting(true);

    const result = await window.authAPI.resetPassword({
      recoveryCode,
      newPassword,
    });

    setAuthenticated(false);
    setPassword("");
    setConfirmPassword("");
    setUsername("");
    setNewPassword("");
    setConfirmNewPassword("");
    setRecoveryCode("");

    setReplacementRecoveryCode(result.recoveryCode);
    setAuthView("showRecoveryCode");
  } catch (error) {
    setAuthError(
      error instanceof Error
        ? error.message
        : "Unable to reset password."
    );
  } finally {
    setSubmitting(false);
  }
};

// Return to administrator login
const returnToLogin = () => {
  setAuthView("login");
  setRecoveryCode("");
  setNewPassword("");
  setConfirmNewPassword("");
  setRecoveredUsername("");
  setAuthError("");
};

  // Show loading screen while checking authentication
  if (checkingAuth) {
    return (
      <div className="auth-screen">
        <div className="auth-loading">
          <div className="auth-logo">
  <Glasses size={42} strokeWidth={1.6} />
</div>

          <h2>OptiMate</h2>
          <p>Starting your optical management system...</p>

          <div className="auth-spinner"></div>
        </div>
      </div>
    );
  }

  
  // Show setup, login, or account recovery screens
  if (!authenticated) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <div className="auth-logo">
  <Glasses size={42} strokeWidth={1.6} />
</div>

          <h1>OptiMate</h1>

          <p className="auth-subtitle">
            {authView === "showRecoveryCode"
              ? "Save your new administrator recovery code"
              : authView === "forgotUsername"
                ? "Recover your administrator username"
                : authView === "forgotPassword"
                  ? "Reset your administrator password"
                  : setupRequired
                    ? "Set up your administrator account"
                    : "Sign in to your optical management system"}
          </p>

          <div className="auth-divider"></div>

          {authView === "showRecoveryCode" ? (
            <>
              <div className="auth-heading">
                <LockKeyhole size={20} />
                <h2>New Recovery Code</h2>
              </div>

              <p className="auth-note">
                Your password has been reset. Your previous recovery code
                is no longer valid. Save this replacement code somewhere
                safe.
              </p>

              <div className="recovery-code-display">
                {replacementRecoveryCode}
              </div>

              <button
                type="button"
                className="auth-submit"
                onClick={() => {
                  setReplacementRecoveryCode("");
                  returnToLogin();
                }}
              >
                I Have Saved My Recovery Code
              </button>
            </>
          ) : authView === "forgotUsername" ? (
            <>
              <div className="auth-heading">
                <LockKeyhole size={20} />
                <h2>Forgot Username?</h2>
              </div>

              {recoveredUsername ? (
                <>
                  <p className="auth-note">
                    Your administrator username is:
                  </p>

                  <div className="recovery-code-display">
                    {recoveredUsername}
                  </div>

                  <button
                    type="button"
                    className="auth-submit"
                    onClick={() => {
                      setUsername(recoveredUsername);
                      returnToLogin();
                    }}
                  >
                    Back to Login
                  </button>
                </>
              ) : (
                <form onSubmit={handleForgotUsername}>
                  <div className="auth-field">
                    <label htmlFor="username-recovery-code">
                      Recovery Code
                    </label>

                    <input
                      id="username-recovery-code"
                      type="text"
                      placeholder="Enter your recovery code"
                      value={recoveryCode}
                      onChange={(event) =>
                        setRecoveryCode(event.target.value)
                      }
                      required
                      disabled={submitting}
                    />
                  </div>

                  {authError && (
                    <div className="auth-error">{authError}</div>
                  )}

                  <button
                    type="submit"
                    className="auth-submit"
                    disabled={submitting}
                  >
                    {submitting ? "Verifying..." : "Recover Username"}
                  </button>

                  <button
                    type="button"
                    className="auth-link"
                    onClick={returnToLogin}
                  >
                    Back to Login
                  </button>
                </form>
              )}
            </>
          ) : authView === "forgotPassword" ? (
            <>
              <div className="auth-heading">
                <LockKeyhole size={20} />
                <h2>Forgot Password?</h2>
              </div>

              <form onSubmit={handleResetPassword}>
                <div className="auth-field">
                  <label htmlFor="password-recovery-code">
                    Recovery Code
                  </label>

                  <input
                    id="password-recovery-code"
                    type="text"
                    placeholder="Enter your recovery code"
                    value={recoveryCode}
                    onChange={(event) =>
                      setRecoveryCode(event.target.value)
                    }
                    required
                    disabled={submitting}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="new-password">
                    New Password
                  </label>

                  <input
                    id="new-password"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(event.target.value)
                    }
                    minLength={8}
                    required
                    autoComplete="new-password"
                    disabled={submitting}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="confirm-new-password">
                    Confirm New Password
                  </label>

                  <input
                    id="confirm-new-password"
                    type="password"
                    placeholder="Re-enter new password"
                    value={confirmNewPassword}
                    onChange={(event) =>
                      setConfirmNewPassword(event.target.value)
                    }
                    minLength={8}
                    required
                    autoComplete="new-password"
                    disabled={submitting}
                  />
                </div>

                {authError && (
                  <div className="auth-error">{authError}</div>
                )}

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={submitting}
                >
                  {submitting ? "Resetting Password..." : "Reset Password"}
                </button>

                <button
                  type="button"
                  className="auth-link"
                  onClick={returnToLogin}
                >
                  Back to Login
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="auth-heading">
                <LockKeyhole size={20} />
                <h2>
                  {setupRequired
                    ? "Create Administrator Account"
                    : "Administrator Login"}
                </h2>
              </div>

              <form onSubmit={handleAuthentication}>
                <div className="auth-field">
                  <label htmlFor="auth-username">Username</label>

                  <input
                    id="auth-username"
                    type="text"
                    placeholder="Enter administrator username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                    minLength={3}
                    maxLength={30}
                    disabled={submitting}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="auth-password">Password</label>

                  <input
                    id="auth-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={
                      setupRequired ? "new-password" : "current-password"
                    }
                    required
                    minLength={setupRequired ? 8 : undefined}
                    disabled={submitting}
                  />
                </div>

                {setupRequired && (
                  <div className="auth-field">
                    <label htmlFor="auth-confirm-password">
                      Confirm Password
                    </label>

                    <input
                      id="auth-confirm-password"
                      type="password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      autoComplete="new-password"
                      required
                      minLength={8}
                      disabled={submitting}
                    />
                  </div>
                )}

                {authError && (
                  <div className="auth-error">{authError}</div>
                )}

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={submitting}
                >
                  {submitting
                    ? "Please wait..."
                    : setupRequired
                      ? "Create Administrator Account"
                      : "Connect"}
                </button>
              </form>

              {setupRequired ? (
                <p className="auth-note">
                  Your administrator account will be used to access
                  OptiMate. Choose a strong password with at least
                  8 characters.
                </p>
              ) : (
                <>
                  <div className="auth-recovery-links">
                    <button
                      type="button"
                      className="auth-link"
                      onClick={() => {
                        setAuthError("");
                        setRecoveryCode("");
                        setRecoveredUsername("");
                        setAuthView("forgotUsername");
                      }}
                    >
                      Forgot Username?
                    </button>

                    <span>·</span>

                    <button
                      type="button"
                      className="auth-link"
                      onClick={() => {
                        setAuthError("");
                        setRecoveryCode("");
                        setAuthView("forgotPassword");
                      }}
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <p className="auth-note">
                    Only the administrator can access this application.
                  </p>
                </>
              )}
            </>
          )}
        </div>

        <div className="auth-footer">
          OptiMate · Optical Management System
        </div>
      </div>
    );
  }


  // Main application — accessible only after authentication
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
  <div className="owner-avatar">
    {shopLogo ? (
      <img src={shopLogo} alt="Shop Logo" />
    ) : (
      <Eye size={22} />
    )}
  </div>

  <div className="owner-details">
    <strong title={shopName}>{shopName}</strong>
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

           <div className="profile">
  {shopLogo ? (
    <img src={shopLogo} alt="Shop Logo" />
  ) : (
    <Eye size={20} />
  )}
</div>

           

<button
  className="logout-button"
  onClick={handleLogout}
  title="Logout"
>
  <LogOut size={18} />
  <span>Logout</span>
</button>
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
        ) : activePage === "Appointments" ? (
          <Appointments />
        ) : activePage === "Laboratory" ? (
          <Laboratory />
        ) : activePage === "Lens Purchase" ? (
          <LensPurchase />
        ) : activePage === "Reports" ? (
          <Reports />
        ) : activePage === "Frames" ? (
  <Frames />
        ) : activePage === "Settings" ? (
  <Settings />
): (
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