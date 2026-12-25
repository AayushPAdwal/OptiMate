
import { useEffect, useState } from "react";
import "./Settings.css";

type SettingsSection =
  | "shop"
  | "invoice"
  | "preferences"
  | "data"
  | "security";

const settingsNavigation = [
  {
    id: "shop" as const,
    label: "Shop Profile",
    description: "Shop information and branding",
    icon: "🏪",
  },
  {
    id: "invoice" as const,
    label: "Invoice & Billing",
    description: "Invoice and payment preferences",
    icon: "🧾",
  },
  {
    id: "preferences" as const,
    label: "General Preferences",
    description: "Application defaults",
    icon: "⚙️",
  },
  {
    id: "data" as const,
    label: "Data Management",
    description: "Backup, restore and migration",
    icon: "🗄️",
  },
  {
    id: "security" as const,
    label: "Security",
    description: "Administrator and application security",
    icon: "🔒",
  },
];

type ShopProfileInput = {
  shopName: string;
  address?: string | null;
  mobile1?: string | null;
  mobile2?: string | null;
  whatsapp1?: string | null;
  whatsapp2?: string | null;
  email?: string | null;
  gstin?: string | null;
};

const defaultProfile: ShopProfileInput = {
  shopName: "Ganesh Optician",
  address:
    "Shop No. 2, Sai Samrth CHS, Opp. Savala Hospital, Jivdaya Lane, Barve Nagar, Ghatkopar West, Mumbai, Maharashtra 400086",
  mobile1: "7208181884",
  mobile2: "7208721283",
  whatsapp1: "7208181884",
  whatsapp2: "7208721283",
  email: "optg303@gmail.com",
  gstin: "",
};

type InvoiceSettingsForm = {
  defaultGstRate: number;
  defaultPaymentMethod: string;
  paperSize: string;
  showPaymentHistory: boolean;
  showPrescriptionPrint: boolean;
  footerText: string;
  termsAndConditions: string;
  paymentInstructions: string;
  billNumberPrefix: string;
  billNumberFormat: string;
};

type OrderNumberSettingsForm = {
  prefix: string;
  numberDigits: number;
  startingNumber: number;
};

const defaultOrderNumberSettings: OrderNumberSettingsForm = {
  prefix: "ORD",
  numberDigits: 4,
  startingNumber: 1,
};

const defaultInvoiceSettings: InvoiceSettingsForm = {
  defaultGstRate: 0,
  defaultPaymentMethod: "Cash",
  paperSize: "A4",
  showPaymentHistory: true,
  showPrescriptionPrint: true,
  footerText: "Thank you for your visit!",
  termsAndConditions: "",
  paymentInstructions: "",
  billNumberPrefix: "BILL",
  billNumberFormat: "SHORT",
};

type GeneralSettingsForm = {
  dateFormat: string;
  appointmentDurationMinutes: number;
  lowStockThreshold: number;
  dashboardDateRange: string;
};

const defaultGeneralSettings: GeneralSettingsForm = {
  dateFormat: "DD/MM/YYYY",
  appointmentDurationMinutes: 30,
  lowStockThreshold: 3,
  dashboardDateRange: "THIS_MONTH",
};


type SecurityOverview = {
  username: string;
  authenticationEnabled: boolean;
  sessionAuthenticated: boolean;
  recoveryCodeConfigured: boolean;
  passwordChangedAt: Date | string;
};

type HistoricalRegisterRow = {
  sourceRow: number;
  serialNo: string | number;
  customerName: string;
  phone: string;
  orderDate: string;
  matchStatus:
    | "EXISTING_MATCH"
    | "POSSIBLE_MATCH"
    | "NEW_CUSTOMER";
  matchedCustomer: {
    id: string;
    name: string;
    phone: string;
  } | null;
  possibleMatches: {
    id: string;
    name: string;
    phone: string;
  }[];
  duplicateReference: boolean;
  duplicateCustomerId: string | null;
};


type HistoricalRegisterValidationRow = {
  sourceRow: number;
  valid: boolean;
  errors: string[];
};

function validateHistoricalRows(
  rows: HistoricalRegisterRow[],
  financialYear: string
): HistoricalRegisterValidationRow[] {
  const serialCounts = new Map<number, number>();

  // Check duplicate serial numbers within the selected workbook.
  rows.forEach((row) => {
    const serial = Number(String(row.serialNo).trim());

    if (Number.isInteger(serial) && serial > 0) {
      serialCounts.set(
        serial,
        (serialCounts.get(serial) ?? 0) + 1
      );
    }
  });

  const [startYearText, endYearText] = financialYear.split("-");

const startYear = Number(startYearText);
const endYear = startYear - (startYear % 100) + Number(endYearText);

  const financialYearStart = new Date(startYear, 3, 1);
  const financialYearEnd = new Date(endYear, 2, 31);

  return rows.map((row) => {
    const errors: string[] = [];

    // Validate serial number.
    const serialText = String(row.serialNo).trim();
    const serial = Number(serialText);

    if (
      !serialText ||
      !Number.isInteger(serial) ||
      serial <= 0
    ) {
      errors.push("Invalid or missing serial number.");
    } else if ((serialCounts.get(serial) ?? 0) > 1) {
      errors.push("Duplicate serial number in this workbook.");
    }

    // Validate customer name.
    if (!row.customerName.trim()) {
      errors.push("Customer name is missing.");
    }

    // Validate date.
    const dateText = String(row.orderDate).trim();

    let parsedDate: Date | null = null;
    let expectedYear = 0;
    let expectedMonth = 0;
    let expectedDay = 0;

    const dmyMatch = dateText.match(
      /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
    );

    const excelMatch = dateText.match(
      /^(\d{1,2})\/(\d{1,2})\/(\d{2})$/
    );

    if (dmyMatch) {
      // DD/MM/YYYY
      expectedDay = Number(dmyMatch[1]);
      expectedMonth = Number(dmyMatch[2]);
      expectedYear = Number(dmyMatch[3]);

      parsedDate = new Date(
        expectedYear,
        expectedMonth - 1,
        expectedDay
      );
    } else if (excelMatch) {
      // Excel preview format: MM/DD/YY
      expectedMonth = Number(excelMatch[1]);
      expectedDay = Number(excelMatch[2]);

      const shortYear = Number(excelMatch[3]);

      expectedYear =
        shortYear >= 50
          ? 1900 + shortYear
          : 2000 + shortYear;

      parsedDate = new Date(
        expectedYear,
        expectedMonth - 1,
        expectedDay
      );
    } else {
      errors.push("Unsupported date format.");
    }

    if (parsedDate) {
      const isRealDate =
        parsedDate.getFullYear() === expectedYear &&
        parsedDate.getMonth() === expectedMonth - 1 &&
        parsedDate.getDate() === expectedDay;

      if (!isRealDate) {
        errors.push("Invalid calendar date.");
      } else if (
        parsedDate < financialYearStart ||
        parsedDate > financialYearEnd
      ) {
        errors.push(
          `Date is outside financial year ${financialYear}.`
        );
      }
    }

    return {
      sourceRow: row.sourceRow,
      valid: errors.length === 0,
      errors,
    };
  });
}

export default function Settings() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("shop");
// Security settings state
const [recoveryCode, setRecoveryCode] = useState("");
const [recoveryLoading, setRecoveryLoading] = useState(false);
const [recoveryMessage, setRecoveryMessage] = useState("");
const [recoveryError, setRecoveryError] = useState("");

const [currentPassword, setCurrentPassword] = useState("");
const [newAdminPassword, setNewAdminPassword] = useState("");
const [confirmAdminPassword, setConfirmAdminPassword] = useState("");
const [passwordSaving, setPasswordSaving] = useState(false);
const [securityMessage, setSecurityMessage] = useState("");
const [securityError, setSecurityError] = useState("");

const [securityOverview, setSecurityOverview] =
  useState<SecurityOverview | null>(null);

const [securityOverviewLoading, setSecurityOverviewLoading] =
  useState(false);

const [securityOverviewError, setSecurityOverviewError] =
  useState("");
  const [form, setForm] =
    useState<ShopProfileInput>(defaultProfile);

    const [invoiceForm, setInvoiceForm] =
  useState<InvoiceSettingsForm>(defaultInvoiceSettings);

  const [generalForm, setGeneralForm] =
  useState<GeneralSettingsForm>(defaultGeneralSettings);

const [generalLoading, setGeneralLoading] = useState(false);
const [generalSaving, setGeneralSaving] = useState(false);

const [invoiceLoading, setInvoiceLoading] = useState(false);
const [invoiceSaving, setInvoiceSaving] = useState(false);
const [orderNumberForm, setOrderNumberForm] =
  useState<OrderNumberSettingsForm>(defaultOrderNumberSettings);

const [orderNumberLoading, setOrderNumberLoading] = useState(false);
const [orderNumberSaving, setOrderNumberSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [backupLoading, setBackupLoading] = useState(false);
const [backupPath, setBackupPath] = useState("");
const [restoreLoading, setRestoreLoading] = useState(false);
const [restoreMessage, setRestoreMessage] = useState("");
const [restoreError, setRestoreError] = useState("");
const [integrityLoading, setIntegrityLoading] = useState(false);
const [historicalFileName, setHistoricalFileName] = useState("");
const [historicalFinancialYear, setHistoricalFinancialYear] =
  useState("2025-26");

const [historicalRows, setHistoricalRows] =
  useState<HistoricalRegisterRow[]>([]);

const [historicalLoading, setHistoricalLoading] = useState(false);
const [historicalError, setHistoricalError] = useState("");

const [historicalImportConfirmed, setHistoricalImportConfirmed] =
  useState(false);

const [historicalImportLoading, setHistoricalImportLoading] =
  useState(false);

const [historicalImportError, setHistoricalImportError] =
  useState("");

const [historicalImportResult, setHistoricalImportResult] =
  useState<
    Awaited<ReturnType<typeof window.historicalRegisterAPI.import>> | null
  >(null);

const historicalValidation = validateHistoricalRows(
  historicalRows,
  historicalFinancialYear
);

const validHistoricalCount = historicalValidation.filter(
  (row) => row.valid
).length;

const invalidHistoricalCount =
  historicalValidation.length - validHistoricalCount;

const [integrityResult, setIntegrityResult] =
  useState<Awaited<
    ReturnType<typeof window.dataManagementAPI.checkIntegrity>
  > | null>(null);
const loadSecurityOverview = async () => {
  setSecurityOverviewLoading(true);
  setSecurityOverviewError("");

  try {
    const result =
      await window.authAPI.getSecurityOverview();

    setSecurityOverview(result);
  } catch (err) {
    setSecurityOverviewError(
      err instanceof Error
        ? err.message
        : "Unable to load security overview."
    );
  } finally {
    setSecurityOverviewLoading(false);
  }
};
const handleHistoricalRegisterSelect = async () => {
  setHistoricalImportConfirmed(false);
setHistoricalImportError("");
setHistoricalImportResult(null);
  setHistoricalLoading(true);
  setHistoricalError("");
  setHistoricalRows([]);
  setHistoricalFileName("");

  try {
    const result =
      await window.historicalRegisterAPI.selectAndPreview(
        historicalFinancialYear
      );

    if (result.cancelled) return;

    setHistoricalFileName(result.fileName ?? "");
    setHistoricalRows(result.rows);
  } catch (err) {
    setHistoricalError(
      err instanceof Error
        ? err.message
        : "Unable to read historical register workbook."
    );
  } finally {
    setHistoricalLoading(false);
  }
};


const handleHistoricalRegisterImport = async () => {
  if (historicalRows.length === 0) {
    setHistoricalImportError("Please select an Excel workbook first.");
    return;
  }

  if (!historicalImportConfirmed) {
    setHistoricalImportError(
      "Please confirm that you have reviewed the import."
    );
    return;
  }

  const invalidRows = historicalValidation.filter(
    (row) => !row.valid
  );

  if (invalidRows.length > 0) {
    setHistoricalImportError(
      "Please correct all validation errors before importing."
    );
    return;
  }

  const unresolvedMatches = historicalRows.filter(
    (row) => row.matchStatus === "POSSIBLE_MATCH"
  );

  if (unresolvedMatches.length > 0) {
    setHistoricalImportError(
      "Please resolve all possible existing customer matches before importing."
    );
    return;
  }

  try {
    setHistoricalImportLoading(true);
    setHistoricalImportError("");
    setHistoricalImportResult(null);

    const result = await window.historicalRegisterAPI.import({
      financialYear: historicalFinancialYear,
      rows: historicalRows.map((row) => ({
        sourceRow: row.sourceRow,
        serialNo: row.serialNo,
        customerName: row.customerName,
        phone: row.phone,
        orderDate: row.orderDate,
      })),
    });

    if (!result?.success) {
      throw new Error("The historical register import was not completed.");
    }

    setHistoricalImportResult(result);
    setHistoricalImportConfirmed(false);
  } catch (error) {
    setHistoricalImportError(
      error instanceof Error
        ? error.message
        : "Historical register import failed."
    );
  } finally {
    setHistoricalImportLoading(false);
  }
};


const handleCheckIntegrity = async () => {
  setIntegrityLoading(true);
  setIntegrityResult(null);

  try {
    const result =
      await window.dataManagementAPI.checkIntegrity();

    setIntegrityResult(result);
  } catch (err) {
    setIntegrityResult({
      success: false,
      checkedAt: new Date().toISOString(),
      databaseAccessible: false,
      message:
        err instanceof Error
          ? err.message
          : "Unable to check database integrity.",
    });
  } finally {
    setIntegrityLoading(false);
  }
};

  

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await window.shopProfileAPI.get();

        if (profile) {
          setForm({
            shopName: profile.shopName,
            address: profile.address ?? "",
            mobile1: profile.mobile1 ?? "",
            mobile2: profile.mobile2 ?? "",
            whatsapp1: profile.whatsapp1 ?? "",
            whatsapp2: profile.whatsapp2 ?? "",
            email: profile.email ?? "",
            gstin: profile.gstin ?? "",
          });

          setLogoPreview(profile.logoDataUrl);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load shop profile."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

 useEffect(() => {
  if (activeSection === "invoice") {
    void loadInvoiceSettings();
    void loadOrderNumberSettings();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "preferences") {
    void loadGeneralSettings();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "security") {
    void loadSecurityOverview();
  }
}, [activeSection]);

  const updateField = (
    field: keyof ShopProfileInput,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const savedProfile =
        await window.shopProfileAPI.save(form);

      setForm({
        shopName: savedProfile.shopName,
        address: savedProfile.address ?? "",
        mobile1: savedProfile.mobile1 ?? "",
        mobile2: savedProfile.mobile2 ?? "",
        whatsapp1: savedProfile.whatsapp1 ?? "",
        whatsapp2: savedProfile.whatsapp2 ?? "",
        email: savedProfile.email ?? "",
        gstin: savedProfile.gstin ?? "",
      });

      setLogoPreview(savedProfile.logoDataUrl);
      setMessage("Shop profile saved successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save shop profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async () => {
    setUploading(true);
    setMessage("");
    setError("");

    try {
      const result =
        await window.shopProfileAPI.uploadLogo();

      if (!result.canceled && result.profile) {
        setLogoPreview(result.profile.logoDataUrl);
        setMessage("Shop logo uploaded successfully.");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to upload logo."
      );
    } finally {
      setUploading(false);
    }
  };

  const loadInvoiceSettings = async () => {
  setInvoiceLoading(true);
  setMessage("");
  setError("");

  try {
    const settings = await window.invoiceSettingsAPI.get();

    setInvoiceForm({
      defaultGstRate: settings.defaultGstRate,
      defaultPaymentMethod: settings.defaultPaymentMethod,
      paperSize: settings.paperSize,
      showPaymentHistory: settings.showPaymentHistory,
      showPrescriptionPrint: settings.showPrescriptionPrint,
      footerText: settings.footerText,
      termsAndConditions: settings.termsAndConditions,
      paymentInstructions: settings.paymentInstructions,
      billNumberPrefix: settings.billNumberPrefix,
      billNumberFormat: settings.billNumberFormat,
    });
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to load invoice settings."
    );
  } finally {
    setInvoiceLoading(false);
  }
};

const loadOrderNumberSettings = async () => {
  setOrderNumberLoading(true);
  setMessage("");
  setError("");

  try {
    const settings = await window.orderNumberSettingsAPI.get();

    setOrderNumberForm({
      prefix: settings.prefix,
      numberDigits: settings.numberDigits,
      startingNumber: settings.startingNumber,
    });
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to load order numbering settings."
    );
  } finally {
    setOrderNumberLoading(false);
  }
};

const handleSaveOrderNumberSettings = async () => {
  setOrderNumberSaving(true);
  setMessage("");
  setError("");

  try {
    const savedSettings =
      await window.orderNumberSettingsAPI.save(orderNumberForm);

    setOrderNumberForm({
      prefix: savedSettings.prefix,
      numberDigits: savedSettings.numberDigits,
      startingNumber: savedSettings.startingNumber,
    });

    setMessage("Order numbering settings saved successfully.");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to save order numbering settings."
    );
  } finally {
    setOrderNumberSaving(false);
  }
};

const loadGeneralSettings = async () => {
  setGeneralLoading(true);
  setMessage("");
  setError("");

  try {
    const settings = await window.generalSettingsAPI.get();

    setGeneralForm({
      dateFormat: settings.dateFormat,
      appointmentDurationMinutes:
        settings.appointmentDurationMinutes,
      lowStockThreshold: settings.lowStockThreshold,
      dashboardDateRange: settings.dashboardDateRange,
    });
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to load general preferences."
    );
  } finally {
    setGeneralLoading(false);
  }
};

const handleSaveGeneralSettings = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setGeneralSaving(true);
  setMessage("");
  setError("");

  try {
    const savedSettings =
      await window.generalSettingsAPI.save(generalForm);

    setGeneralForm({
      dateFormat: savedSettings.dateFormat,
      appointmentDurationMinutes:
        savedSettings.appointmentDurationMinutes,
      lowStockThreshold: savedSettings.lowStockThreshold,
      dashboardDateRange: savedSettings.dashboardDateRange,
    });

    setMessage("General preferences saved successfully.");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to save general preferences."
    );
  } finally {
    setGeneralSaving(false);
  }
};
const handleSaveInvoiceSettings = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setInvoiceSaving(true);
  setMessage("");
  setError("");

  try {
    const savedSettings =
      await window.invoiceSettingsAPI.save(invoiceForm);

    setInvoiceForm({
      defaultGstRate: savedSettings.defaultGstRate,
      defaultPaymentMethod: savedSettings.defaultPaymentMethod,
      paperSize: savedSettings.paperSize,
      showPaymentHistory: savedSettings.showPaymentHistory,
      showPrescriptionPrint: savedSettings.showPrescriptionPrint,
      footerText: savedSettings.footerText,
      termsAndConditions: savedSettings.termsAndConditions,
      paymentInstructions: savedSettings.paymentInstructions,
      billNumberPrefix: savedSettings.billNumberPrefix,
      billNumberFormat: savedSettings.billNumberFormat,
    });

    setMessage("Invoice and billing settings saved successfully.");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to save invoice settings."
    );
  } finally {
    setInvoiceSaving(false);
  }
};

const handleCreateBackup = async () => {
  setBackupLoading(true);
  setMessage("");
  setError("");
  setBackupPath("");

  try {
    const result = await window.dataManagementAPI.createBackup();

    if (result.cancelled) {
      return;
    }

    if (!result.success) {
      setError(result.message || "Unable to create database backup.");
      return;
    }

    setBackupPath(result.filePath ?? "");
    setMessage(result.message);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to create database backup."
    );
  } finally {
    setBackupLoading(false);
  }
};

const handleRestoreBackup = async () => {
  setRestoreLoading(true);
  setRestoreMessage("");
  setRestoreError("");

  try {
    const result = await window.dataManagementAPI.restoreBackup();

    if (result.cancelled) {
      return;
    }

    if (!result.success) {
      setRestoreError(result.message || "Unable to restore database.");
      return;
    }

    setRestoreMessage(result.message);
  } catch (err) {
    setRestoreError(
      err instanceof Error ? err.message : "Unable to restore database."
    );
  } finally {
    setRestoreLoading(false);
  }
};

// Generate or replace administrator recovery code
const handleGenerateRecoveryCode = async () => {
  setRecoveryLoading(true);
  setRecoveryMessage("");
  setRecoveryError("");
  setRecoveryCode("");

  try {
    const result = await window.authAPI.generateRecoveryCode();

    setRecoveryCode(result.recoveryCode);
    setRecoveryMessage(
      "Recovery code generated. Save it somewhere safe; it will only be displayed once."
    );
    await loadSecurityOverview();
  } catch (err) {
    setRecoveryError(
      err instanceof Error
        ? err.message
        : "Unable to generate recovery code."
    );
  } finally {
    setRecoveryLoading(false);
  }
};

// Change administrator password
const handleChangeAdminPassword = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setSecurityMessage("");
  setSecurityError("");

  if (newAdminPassword.length < 8) {
    setSecurityError("New password must contain at least 8 characters.");
    return;
  }

  if (newAdminPassword !== confirmAdminPassword) {
    setSecurityError("New passwords do not match.");
    return;
  }

  if (currentPassword === newAdminPassword) {
    setSecurityError("New password must be different from the current password.");
    return;
  }

  setPasswordSaving(true);

  try {
    await window.authAPI.changePassword({
      currentPassword,
      newPassword: newAdminPassword,
    });

    setCurrentPassword("");
    setNewAdminPassword("");
    setConfirmAdminPassword("");

    setSecurityMessage("Administrator password changed successfully.");
    await loadSecurityOverview();
  } catch (err) {
    setSecurityError(
      err instanceof Error
        ? err.message
        : "Unable to change administrator password."
    );
  } finally {
    setPasswordSaving(false);
  }
};

  

  const activeNavigation = settingsNavigation.find(
    (item) => item.id === activeSection
  );

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>
            Manage your shop, billing, application and data.
          </p>
        </div>
      </div>

      <div className="settings-layout">

        {/* Settings Navigation */}
        <aside className="settings-sidebar">
          <div className="settings-sidebar-heading">
            SETTINGS MENU
          </div>

          <div className="settings-nav-list">
            {settingsNavigation.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`settings-nav-item ${
                  activeSection === item.id ? "active" : ""
                }`}
               onClick={() => {
  if (activeSection === "security" && item.id !== "security") {
    setRecoveryCode("");
    setRecoveryMessage("");
    setRecoveryError("");
  }

  setActiveSection(item.id);
  setMessage("");
  setError("");
  setSecurityMessage("");
  setSecurityError("");
}}
              >
                <span className="settings-nav-icon">
                  {item.icon}
                </span>

                <span className="settings-nav-text">
                  <strong>{item.label}</strong>
                  <small>{item.description}</small>
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Settings Content */}
        <main className="settings-content">
          <div className="settings-content-heading">
            <div>
              <h2>{activeNavigation?.label}</h2>
              <p>{activeNavigation?.description}</p>
            </div>
          </div>

          {activeSection === "shop" && (
            loading ? (
              <div className="settings-loading">
                Loading shop profile...
              </div>
            ) : (
              <form onSubmit={handleSave}>
                <section className="settings-card">
                  <div className="settings-section-heading">
                    <h2>Shop Information</h2>
                    <p>
                      These details will be used on your bills
                      and invoices.
                    </p>
                  </div>

                  <div className="shop-logo-section">
                    <div className="shop-logo-preview">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Shop logo"
                        />
                      ) : (
                        <span>LOGO</span>
                      )}
                    </div>

                    <div className="shop-logo-actions">
                      <strong>Shop Logo</strong>
                      <p>
                        Upload PNG, JPG or WEBP format.
                      </p>

                      <button
                        type="button"
                        className="settings-secondary-button"
                        onClick={handleLogoUpload}
                        disabled={uploading}
                      >
                        {uploading
                          ? "Uploading..."
                          : "Upload / Replace Logo"}
                      </button>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="settings-form-grid">
                    <div className="settings-field full-width">
                      <label htmlFor="shopName">
                        Shop Name *
                      </label>
                      <input
                        id="shopName"
                        value={form.shopName}
                        onChange={(e) =>
                          updateField("shopName", e.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="settings-field full-width">
                      <label htmlFor="address">
                        Shop Address
                      </label>
                      <textarea
                        id="address"
                        value={form.address ?? ""}
                        onChange={(e) =>
                          updateField("address", e.target.value)
                        }
                        rows={3}
                      />
                    </div>

                    {(
                      [
                        ["mobile1", "Mobile Number 1"],
                        ["mobile2", "Mobile Number 2"],
                        ["whatsapp1", "WhatsApp Number 1"],
                        ["whatsapp2", "WhatsApp Number 2"],
                        ["email", "Email Address"],
                        ["gstin", "GSTIN"],
                      ] as const
                    ).map(([field, label]) => (
                      <div className="settings-field" key={field}>
                        <label htmlFor={field}>
                          {label}
                        </label>
                        <input
                          id={field}
                          type={field === "email" ? "email" : "text"}
                          value={form[field] ?? ""}
                          onChange={(e) =>
                            updateField(field, e.target.value)
                          }
                        />
                      </div>
                    ))}
                  </div>

                  {message && (
                    <div className="settings-success">
                      {message}
                    </div>
                  )}

                  {error && (
                    <div className="settings-error">
                      {error}
                    </div>
                  )}

                  <div className="settings-footer">
                    <button
                      type="submit"
                      className="settings-save-button"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving..."
                        : "Save Shop Profile"}
                    </button>
                  </div>
                </section>
              </form>
            )
          )}

          {activeSection === "invoice" && (
  invoiceLoading ? (
    <div className="settings-loading">
      Loading invoice settings...
    </div>
  ) : (
    <form onSubmit={handleSaveInvoiceSettings}>
      {/* GST AND PAYMENT DEFAULTS */}
      <section className="settings-card invoice-settings-card">
        <div className="settings-section-heading">
          <h2>Billing Defaults</h2>
          <p>
            Configure the default tax rate and payment method
            for new bills.
          </p>
        </div>

        <div className="settings-form-grid">
          <div className="settings-field">
            <label htmlFor="defaultGstRate">
              Default GST Rate
            </label>

            <select
              id="defaultGstRate"
              value={String(invoiceForm.defaultGstRate)}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  defaultGstRate: Number(e.target.value),
                }))
              }
            >
              <option value="0">0% - No GST</option>
              <option value="5">5%</option>
              <option value="12">12%</option>
              <option value="18">18%</option>
              <option value="28">28%</option>
              {![0, 5, 12, 18, 28].includes(invoiceForm.defaultGstRate) && (
  <option value={String(invoiceForm.defaultGstRate)}>
    Custom - {invoiceForm.defaultGstRate}%
  </option>
)}
            </select>

            <input
              type="number"
              aria-label="Custom GST rate"
              min="0"
              max="100"
              step="0.01"
              value={invoiceForm.defaultGstRate}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  defaultGstRate:
                    e.target.value === ""
                      ? 0
                      : Number(e.target.value),
                }))
              }
              placeholder="Enter custom GST percentage"
            />

            <small className="invoice-field-hint">
              Enter any rate from 0% to 100%.
            </small>
          </div>

          <div className="settings-field">
            <label htmlFor="defaultPaymentMethod">
              Default Payment Method
            </label>

            <select
              id="defaultPaymentMethod"
              value={invoiceForm.defaultPaymentMethod}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  defaultPaymentMethod: e.target.value,
                }))
              }
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>

          <div className="settings-field">
            <label htmlFor="paperSize">
              Invoice Paper Size
            </label>

            <select
              id="paperSize"
              value={invoiceForm.paperSize}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  paperSize: e.target.value,
                }))
              }
            >
              <option value="A4">A4 - Standard</option>
              <option value="A5">A5 - Compact</option>
            </select>
          </div>
        </div>
      </section>

      {/* INVOICE APPEARANCE */}
      <section className="settings-card invoice-settings-card">
        <div className="settings-section-heading">
          <h2>Invoice Appearance</h2>
          <p>
            Control which information is displayed on printed
            and downloaded invoices.
          </p>
        </div>

        <label className="invoice-checkbox-row">
          <input
            type="checkbox"
            checked={invoiceForm.showPaymentHistory}
            onChange={(e) =>
              setInvoiceForm((prev) => ({
                ...prev,
                showPaymentHistory: e.target.checked,
              }))
            }
          />

          <span>
            <strong>Show Payment History</strong>
            <small>
              Display payments received and their details on invoices.
            </small>
          </span>
        </label>

<label className="invoice-checkbox-row">
  <input
    type="checkbox"
    checked={invoiceForm.showPrescriptionPrint}
    onChange={(e) =>
      setInvoiceForm((prev) => ({
        ...prev,
        showPrescriptionPrint: e.target.checked,
      }))
    }
  />

  <span>
    <strong>Show Prescription Print Option</strong>
    <small>
      Allow printing prescriptions from bills. Disabling this
      hides the prescription print option without deleting
      prescription records.
    </small>
  </span>
</label>
        <div className="settings-divider" />

        <div className="settings-form-grid">
          <div className="settings-field full-width">
            <label htmlFor="footerText">
              Invoice Footer Message
            </label>

            <textarea
              id="footerText"
              rows={2}
              value={invoiceForm.footerText}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  footerText: e.target.value,
                }))
              }
              placeholder="Thank you for your visit!"
            />
          </div>

          <div className="settings-field full-width">
            <label htmlFor="termsAndConditions">
              Terms & Conditions
            </label>

            <textarea
              id="termsAndConditions"
              rows={4}
              value={invoiceForm.termsAndConditions}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  termsAndConditions: e.target.value,
                }))
              }
              placeholder="Enter your invoice terms and conditions..."
            />
          </div>
        </div>
      </section>

      {/* PAYMENT INSTRUCTIONS */}
      <section className="settings-card invoice-settings-card">
        <div className="settings-section-heading">
          <h2>Payment Instructions</h2>
          <p>
            Add payment information that customers should see
            on their invoices.
          </p>
        </div>

        <div className="settings-field">
          <label htmlFor="paymentInstructions">
            Payment Instructions
          </label>

          <textarea
            id="paymentInstructions"
            rows={3}
            value={invoiceForm.paymentInstructions}
            onChange={(e) =>
              setInvoiceForm((prev) => ({
                ...prev,
                paymentInstructions: e.target.value,
              }))
            }
            placeholder="Example: You can pay using UPI or bank transfer..."
          />
        </div>
      </section>

      {/* BILL NUMBER SETTINGS */}
      <section className="settings-card invoice-settings-card">
        <div className="settings-section-heading">
          <h2>Bill Numbering</h2>
          <p>
            Configure the prefix and numbering format for
            newly generated bills.
          </p>
        </div>

        <div className="settings-form-grid">
          <div className="settings-field">
            <label htmlFor="billNumberPrefix">
              Bill Number Prefix
            </label>

            <input
              id="billNumberPrefix"
              type="text"
              maxLength={10}
              value={invoiceForm.billNumberPrefix}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  billNumberPrefix: e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9-]/g, ""),
                }))
              }
              placeholder="BILL"
              required
            />

            <small className="invoice-field-hint">
              Example: BILL, GO, INV.
            </small>
          </div>

          <div className="settings-field">
            <label htmlFor="billNumberFormat">
              Bill Number Format
            </label>

            <select
              id="billNumberFormat"
              value={invoiceForm.billNumberFormat}
              onChange={(e) =>
                setInvoiceForm((prev) => ({
                  ...prev,
                  billNumberFormat: e.target.value,
                }))
              }
            >
              <option value="SHORT">
                Short - Sequential number
              </option>
              <option value="DATE">
                Date based - Includes date
              </option>
            </select>

            <small className="invoice-field-hint">
              Applies to newly generated bill numbers only.
            </small>
          </div>
        </div>
      </section>

            {/* ORDER NUMBER SETTINGS */}
      <section className="settings-card invoice-settings-card">
        <div className="settings-section-heading">
          <h2>Order Numbering</h2>
          <p>
            Configure the prefix and sequence for newly created
            spectacle orders. Numbers reset automatically every
            Indian financial year.
          </p>
        </div>

        {orderNumberLoading ? (
          <div className="settings-loading">
            Loading order numbering settings...
          </div>
        ) : (
          <>
            <div className="settings-form-grid">
              <div className="settings-field">
                <label htmlFor="orderNumberPrefix">
                  Order Number Prefix
                </label>

                <input
                  id="orderNumberPrefix"
                  type="text"
                  maxLength={10}
                  value={orderNumberForm.prefix}
                  onChange={(e) =>
                    setOrderNumberForm((prev) => ({
                      ...prev,
                      prefix: e.target.value
                        .toUpperCase()
                        .replace(/[^A-Z0-9-]/g, ""),
                    }))
                  }
                  placeholder="ORD"
                  required
                />

                <small className="invoice-field-hint">
                  Example: ORD, GO, SPEC.
                </small>
              </div>

              <div className="settings-field">
                <label htmlFor="orderNumberDigits">
                  Number of Digits
                </label>

                <select
                  id="orderNumberDigits"
                  value={String(orderNumberForm.numberDigits)}
                  onChange={(e) =>
                    setOrderNumberForm((prev) => ({
                      ...prev,
                      numberDigits: Number(e.target.value),
                    }))
                  }
                >
                  {[3, 4, 5, 6, 7, 8].map((digits) => (
                    <option key={digits} value={digits}>
                      {digits} digits
                    </option>
                  ))}
                </select>
              </div>

              <div className="settings-field">
                <label htmlFor="orderStartingNumber">
                  Starting Number
                </label>

                <input
                  id="orderStartingNumber"
                  type="number"
                  min="1"
                  step="1"
                  value={orderNumberForm.startingNumber}
                  onChange={(e) =>
                    setOrderNumberForm((prev) => ({
                      ...prev,
                      startingNumber:
                        e.target.value === ""
                          ? 1
                          : Number(e.target.value),
                    }))
                  }
                  required
                />

                <small className="invoice-field-hint">
                  First number used when a new financial-year
                  sequence is created.
                </small>
              </div>
            </div>

            <div className="settings-divider" />

            <div className="data-backup-info">
              <div className="data-backup-icon">
                🔢
              </div>

              <div>
                <h3>Order Number Preview</h3>
                <p>
                  {(() => {
                    const today = new Date();
                    const year = today.getFullYear();
                    const month = today.getMonth();

                    const fyStart = month >= 3 ? year : year - 1;
                    const fyEnd = fyStart + 1;

                    const financialYear =
                      `${String(fyStart).slice(-2)}-${String(fyEnd).slice(-2)}`;

                    return (
                      `${orderNumberForm.prefix || "ORD"}/${financialYear}/${String(
                        orderNumberForm.startingNumber
                      ).padStart(orderNumberForm.numberDigits, "0")}`
                    );
                  })()}
                </p>
                <small>
                  Example of the first number in a new financial-year sequence.
                </small>
              </div>
            </div>

            <small className="invoice-field-hint">
              Existing order numbers will not change. The starting
              number only applies when a new financial-year sequence
              is first created. Existing sequences continue from
              their saved number.
            </small>

            <div className="settings-footer">
              <button
                type="button"
                className="settings-save-button"
                onClick={handleSaveOrderNumberSettings}
                disabled={orderNumberSaving}
              >
                {orderNumberSaving
                  ? "Saving..."
                  : "Save Order Numbering"}
              </button>
            </div>
          </>
        )}
      </section>

      {message && (
        <div className="settings-success">
          {message}
        </div>
      )}

      {error && (
        <div className="settings-error">
          {error}
        </div>
      )}

      <div className="settings-footer">
        <button
          type="submit"
          className="settings-save-button"
          disabled={invoiceSaving}
        >
          {invoiceSaving
            ? "Saving..."
            : "Save Invoice Settings"}
        </button>
      </div>
    </form>
  )
)}
{activeSection === "preferences" && (
  generalLoading ? (
    <div className="settings-loading">
      Loading general preferences...
    </div>
  ) : (
    <form onSubmit={handleSaveGeneralSettings}>
      <section className="settings-card">
        <div className="settings-section-heading">
          <h2>Application Defaults</h2>
          <p>
            Configure date display, appointment scheduling,
            inventory alerts and dashboard reporting.
          </p>
        </div>

        <div className="settings-form-grid">
          <div className="settings-field">
            <label htmlFor="dateFormat">Date Format</label>
            <select
              id="dateFormat"
              value={generalForm.dateFormat}
              onChange={(e) =>
                setGeneralForm((prev) => ({
                  ...prev,
                  dateFormat: e.target.value,
                }))
              }
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY (21/12/2026)</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY (12/21/2026)</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD (2026-12-21)</option>
            </select>
          </div>

          <div className="settings-field">
            <label htmlFor="appointmentDurationMinutes">
              Default Appointment Duration
            </label>
            <select
              id="appointmentDurationMinutes"
              value={String(generalForm.appointmentDurationMinutes)}
              onChange={(e) =>
                setGeneralForm((prev) => ({
                  ...prev,
                  appointmentDurationMinutes: Number(e.target.value),
                }))
              }
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
            </select>
          </div>

          <div className="settings-field">
            <label htmlFor="lowStockThreshold">
              Low-Stock Alert Threshold
            </label>
            <input
              id="lowStockThreshold"
              type="number"
              min="0"
              max="999"
              step="1"
              value={generalForm.lowStockThreshold}
              onChange={(e) =>
                setGeneralForm((prev) => ({
                  ...prev,
                  lowStockThreshold:
                    e.target.value === "" ? 0 : Number(e.target.value),
                }))
              }
              required
            />
            <small className="invoice-field-hint">
              Show a low-stock alert when available inventory reaches
              this quantity or less. Set 0 to disable the threshold alert.
            </small>
          </div>

          <div className="settings-field">
            <label htmlFor="dashboardDateRange">
              Dashboard Date Range
            </label>
            <select
              id="dashboardDateRange"
              value={generalForm.dashboardDateRange}
              onChange={(e) =>
                setGeneralForm((prev) => ({
                  ...prev,
                  dashboardDateRange: e.target.value,
                }))
              }
            >
              <option value="TODAY">Today</option>
              <option value="THIS_WEEK">This Week</option>
              <option value="THIS_MONTH">This Month</option>
              <option value="THIS_YEAR">This Year</option>
            </select>
          </div>
        </div>
      </section>

      {message && (
        <div className="settings-success">{message}</div>
      )}

      {error && (
        <div className="settings-error">{error}</div>
      )}

      <div className="settings-footer">
        <button
          type="submit"
          className="settings-save-button"
          disabled={generalSaving}
        >
          {generalSaving
            ? "Saving..."
            : "Save General Preferences"}
        </button>
      </div>
    </form>
  )
)}

          {activeSection === "data" && (
  <>
    <section className="settings-card">
      <div className="settings-section-heading">
        <h2>Database Backup</h2>
        <p>
          Create a secure copy of your OptiMate database
          to protect your shop records.
        </p>
      </div>

      <div className="data-backup-info">
        <div className="data-backup-icon">
          🗄️
        </div>

        <div>
          <h3>Create Database Backup</h3>
          <p>
            Save a copy of your customers, prescriptions,
            examinations, orders, bills, payments,
            inventory and application settings.
          </p>
        </div>
      </div>

      <div className="settings-divider" />

      <div className="data-backup-details">
        <div>
          <strong>Backup format</strong>
          <span>SQLite Database (.db)</span>
        </div>

        <div>
          <strong>Backup filename</strong>
          <span>OptiMate-Backup-Date-Time.db</span>
        </div>

        <div>
          <strong>Storage location</strong>
          <span>Folder selected by you</span>
        </div>
      </div>

      {message && (
        <div className="settings-success">
          {message}
        </div>
      )}

      {error && (
        <div className="settings-error">
          {error}
        </div>
      )}

      {backupPath && (
        <div className="data-backup-path">
          <strong>Backup saved at:</strong>
          <p>{backupPath}</p>
        </div>
      )}

      <div className="settings-footer">
        <button
          type="button"
          className="settings-save-button"
          onClick={handleCreateBackup}
          disabled={backupLoading}
        >
          {backupLoading
            ? "Creating Backup..."
            : "Create Database Backup"}
        </button>
      </div>
    </section>

    <section className="settings-card">
      <div className="settings-card">
  <div className="settings-card-header">
    <h3>Restore Database</h3>
    <p>
      Restore your OptiMate data from a previously created database backup.
    </p>
  </div>

  <div className="data-backup-info">
    <div className="data-backup-icon">↻</div>
    <div>
      <h3>Restore Previous Data</h3>
      <p>
        Select an OptiMate backup file. Your current database will first
        be backed up automatically before restoration.
      </p>
    </div>
  </div>

  {restoreMessage && (
    <div className="settings-success">{restoreMessage}</div>
  )}

  {restoreError && (
    <div className="settings-error">{restoreError}</div>
  )}

  <button
    type="button"
    className="settings-save-btn"
    onClick={handleRestoreBackup}
    disabled={restoreLoading}
  >
    {restoreLoading ? "Preparing Restore..." : "Select Backup & Restore"}
  </button>
</div>


<section className="settings-card">
  <div className="settings-section-heading">
    <h2>Database Health & Integrity</h2>
    <p>
      Check the health and consistency of your OptiMate database.
    </p>
  </div>

  <div className="data-backup-info">
    <div className="data-backup-icon">
      🛡️
    </div>

    <div>
      <h3>Database Integrity Check</h3>
      <p>
        Verify SQLite database integrity, foreign-key
        relationships and essential application tables.
      </p>
    </div>
  </div>

  <div className="settings-footer">
    <button
      type="button"
      className="settings-save-button"
      onClick={handleCheckIntegrity}
      disabled={integrityLoading}
    >
      {integrityLoading
        ? "Checking Database..."
        : "Run Integrity Check"}
    </button>
  </div>

  {integrityResult && (
    <div className="database-integrity-results">
      <div className="settings-divider" />

      <div className="settings-section-heading">
        <h3>Integrity Check Results</h3>
      </div>

      <div className={
        integrityResult.success
          ? "settings-success"
          : "settings-error"
      }>
        {integrityResult.success
          ? "✓ Database is healthy. All checks passed."
          : "⚠ Database check found issues. Review the results below."}
      </div>

      <div className="data-backup-details">
        <div>
          <strong>Database Accessibility</strong>
          <span>
            {integrityResult.databaseAccessible
              ? "✓ Accessible"
              : "✗ Not accessible"}
          </span>
        </div>

        <div>
          <strong>SQLite Integrity</strong>
          <span>
            {integrityResult.integrity
              ? integrityResult.integrity.passed
                ? "✓ Passed"
                : "✗ Failed"
              : "Not available"}
          </span>
        </div>

        <div>
          <strong>Foreign Key Validation</strong>
          <span>
            {integrityResult.foreignKeys
              ? integrityResult.foreignKeys.passed
                ? "✓ Passed"
                : `✗ ${integrityResult.foreignKeys.errorCount} errors`
              : "Not available"}
          </span>
        </div>

        <div>
          <strong>Essential Tables</strong>
          <span>
            {integrityResult.tables
              ? integrityResult.tables.passed
                ? `✓ Passed (${integrityResult.tables.total} tables found)`
                : "✗ Customer table missing"
              : "Not available"}
          </span>
        </div>
      </div>

      {integrityResult.integrity &&
        !integrityResult.integrity.passed && (
          <div className="settings-error">
            <strong>SQLite Integrity Messages</strong>
            {integrityResult.integrity.messages.map(
              (item, index) => (
                <p key={index}>{item}</p>
              )
            )}
          </div>
        )}

      {integrityResult.foreignKeys &&
        !integrityResult.foreignKeys.passed && (
          <div className="settings-error">
            <strong>Foreign Key Errors</strong>
            <p>
              {integrityResult.foreignKeys.errorCount}
              {" "}relationship errors detected.
            </p>
          </div>
        )}

      {!integrityResult.success && (
        <div className="settings-error">
          {integrityResult.message}
        </div>
      )}

      <div className="data-backup-path">
        <strong>Last checked:</strong>
        <p>
          {new Date(
            integrityResult.checkedAt
          ).toLocaleString("en-IN")}
        </p>
      </div>
    </div>
  )}
</section>


     
<section className="settings-card historical-migration-card">
  <div className="settings-section-heading">
    <h2>Historical Register Import</h2>
    <p>
      Import references from your previous handwritten daily order registers.
    </p>
  </div>

  <div className="data-backup-info">
    <div className="data-backup-icon">📚</div>
    <div>
      <h3>Import Customer Register References</h3>
      <p>
        Import customer names, mobile numbers, register serial numbers
        and original order dates. Existing orders and bills will remain untouched.
      </p>
    </div>
  </div>

  <div className="settings-divider" />

  <div className="settings-form-grid">
    <div className="settings-field">
      <label htmlFor="historicalFinancialYear">
        Register Financial Year
      </label>

      <select
        id="historicalFinancialYear"
        value={historicalFinancialYear}
        onChange={(e) => {
  setHistoricalFinancialYear(e.target.value);
  setHistoricalRows([]);
  setHistoricalFileName("");
  setHistoricalError("");
}}
      >
        <option value="2025-26">2025-26</option>
        <option value="2026-27">2026-27</option>
      </select>
    </div>
  </div>

  <div className="settings-footer">
    <button
      type="button"
      className="settings-save-button"
      onClick={handleHistoricalRegisterSelect}
      disabled={historicalLoading}
    >
      {historicalLoading
        ? "Reading Excel..."
        : "Select Historical Register Excel"}
    </button>
  </div>

  {historicalError && (
    <div className="settings-error">
      {historicalError}
    </div>
  )}

  {historicalFileName && (
    <>
      <div className="data-backup-path">
        <strong>Selected workbook:</strong>
        <p>{historicalFileName}</p>
      </div>

      <div className="data-backup-details">
        <div>
          <strong>Financial Year</strong>
          <span>{historicalFinancialYear}</span>
        </div>

        <div>
          <strong>Entries Found</strong>
          <span>{historicalRows.length}</span>
        </div>

        <div>
          <strong>Source Worksheet</strong>
          <span>DAILY REGISTER</span>
        </div>
      </div>

      <div className="settings-divider" />

      <h3>Register Preview</h3>

      
{historicalRows.length > 0 ? (
  <>
    <div className="data-backup-details">
      <div>
        <strong>Total Entries</strong>
        <span>{historicalRows.length}</span>
      </div>

      <div>
        <strong>Valid Entries</strong>
        <span>{validHistoricalCount}</span>
      </div>

      <div>
        <strong>Entries Needing Correction</strong>
        <span>{invalidHistoricalCount}</span>
      </div>
    </div>

    <div className="customer-table-scroll">
      <table className="customer-table">
        <thead>
  <tr>
    <th>Excel Row</th>
    <th>Serial No.</th>
    <th>Customer Name</th>
    <th>Mobile Number</th>
    <th>Order Date</th>
    <th>Customer Match</th>
    <th>Possible Existing Customers</th>
    <th>Database Reference</th>
    <th>Validation</th>
  </tr>
</thead>

        <tbody>
  {historicalRows.map((row, index) => {
    const validation = historicalValidation[index];

    return (
      <tr key={`${row.sourceRow}-${index}`}>
        <td>{row.sourceRow}</td>
        <td>{row.serialNo || "—"}</td>
        <td>{row.customerName || "—"}</td>
        <td>{row.phone || "Not recorded"}</td>
        <td>{row.orderDate || "Missing"}</td>

        <td>
          {row.matchStatus === "EXISTING_MATCH" && (
            <span className="settings-success">
              ✓ Existing customer
            </span>
          )}

          {row.matchStatus === "POSSIBLE_MATCH" && (
            <span className="settings-error">
              ⚠ Manual review required
            </span>
          )}

          {row.matchStatus === "NEW_CUSTOMER" && (
            <span>New customer</span>
          )}
        </td>

        <td>
          {row.matchedCustomer ? (
            <>
              <strong>{row.matchedCustomer.name}</strong>
              <br />
              {row.matchedCustomer.phone}
            </>
          ) : row.possibleMatches.length > 0 ? (
            row.possibleMatches.map((customer) => (
              <div key={customer.id}>
                <strong>{customer.name}</strong>
                <br />
                {customer.phone || "No mobile recorded"}
              </div>
            ))
          ) : (
            "No matching customer found"
          )}
        </td>

        <td>
          {row.duplicateReference ? (
            <span className="settings-error">
              ⚠ Already exists
            </span>
          ) : (
            <span className="settings-success">
              ✓ Not found
            </span>
          )}
        </td>

        <td>
          {validation.valid ? (
            <span className="settings-success">
              ✓ Valid
            </span>
          ) : (
            <span className="settings-error">
              {validation.errors.join(" ")}
            </span>
          )}
        </td>
      </tr>
    );
  })}
</tbody>
      </table>


{/* Historical Register Import Confirmation */}
{historicalRows.length > 0 && (
  <div
    style={{
      marginTop: "20px",
      padding: "16px",
      border: "1px solid var(--border-color)",
      borderRadius: "8px",
    }}
  >
    <label
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        cursor: "pointer",
      }}
    >
      <input
        type="checkbox"
        checked={historicalImportConfirmed}
        onChange={(event) => {
          setHistoricalImportConfirmed(event.target.checked);
          setHistoricalImportError("");
        }}
        disabled={historicalImportLoading}
      />

      <span>
        I have reviewed the Excel preview, customer matches,
        duplicate references, and validation results. I understand
        that confirming will save the eligible historical records
        into the database.
      </span>
    </label>

    {historicalImportError && (
      <p style={{ color: "#dc2626", marginTop: "12px" }}>
        {historicalImportError}
      </p>
    )}

    <button
      type="button"
      onClick={handleHistoricalRegisterImport}
      disabled={
        historicalImportLoading ||
        !historicalImportConfirmed ||
        historicalRows.length === 0 ||
        historicalValidation.some((row) => !row.valid) ||
        historicalRows.some(
          (row) => row.matchStatus === "POSSIBLE_MATCH"
        )
      }
      style={{ marginTop: "16px" }}
    >
      {historicalImportLoading
        ? "Importing..."
        : "Confirm & Import Historical Records"}
    </button>
  </div>
)}

{/* Historical Register Import Result */}
{historicalImportResult && (
  <div style={{ marginTop: "20px" }}>
    <h3>Historical Import Completed</h3>

    <p>Financial Year: {historicalImportResult.financialYear}</p>
    <p>Total Entries: {historicalImportResult.totalEntries}</p>
    <p>New Customers Created: {historicalImportResult.createdCustomers}</p>
    <p>Existing Customers Reused: {historicalImportResult.reusedCustomers}</p>
    <p>Register References Saved: {historicalImportResult.createdReferences}</p>
    <p>Duplicate References Skipped: {historicalImportResult.skippedReferences}</p>
  </div>
)}

    </div>

    {invalidHistoricalCount === 0 ? (
      <div className="settings-error">
  Preview only. No database records have been modified.
  Existing customer matches, possible matches and duplicate
  references are displayed for review. Import is not yet enabled.
</div>
    ) : (
      <div className="settings-error">
        {invalidHistoricalCount} entries need correction
        before they can be imported.
      </div>
    )}
  </>
) : (
  <div className="settings-error">
    No register entries were found. Please check the
    DAILY REGISTER worksheet.
  </div>
)}



      <div className="settings-error">
        Preview only. No customer or database records have been modified.
        Customer matching, duplicate detection and import confirmation
        will be implemented next.
      </div>
    </>
  )}
</section>

    </section>
  </>
)}

          {activeSection === "security" && (
  <>

  {/* SECURITY OVERVIEW */}
<section className="settings-card">
  <div className="settings-section-heading">
    <h2>Security Overview</h2>
    <p>
      Review your administrator account and current
      application security status.
    </p>
  </div>

  {securityOverviewLoading ? (
    <div className="settings-loading">
      Loading security information...
    </div>
  ) : securityOverviewError ? (
    <div className="settings-error">
      {securityOverviewError}
    </div>
  ) : securityOverview ? (
    <>
      <div className="data-backup-details">
        <div>
          <strong>Administrator Username</strong>
          <span>{securityOverview.username}</span>
        </div>

        <div>
          <strong>Authentication</strong>
          <span>
            {securityOverview.authenticationEnabled
              ? "✓ Enabled"
              : "✗ Disabled"}
          </span>
        </div>

        <div>
          <strong>Current Session</strong>
          <span>
            {securityOverview.sessionAuthenticated
              ? "✓ Authenticated"
              : "✗ Not authenticated"}
          </span>
        </div>

        <div>
          <strong>Recovery Code</strong>
          <span>
            {securityOverview.recoveryCodeConfigured
              ? "✓ Generated"
              : "Not generated"}
          </span>
        </div>

        <div>
          <strong>Password Last Changed</strong>
          <span>
            {securityOverview.passwordChangedAt
              ? new Date(
                  securityOverview.passwordChangedAt
                ).toLocaleString("en-IN")
              : "Not available"}
          </span>
        </div>
      </div>

      <div className="settings-footer">
        <button
          type="button"
          className="settings-secondary-button"
          onClick={loadSecurityOverview}
          disabled={securityOverviewLoading}
        >
          Refresh Security Status
        </button>
      </div>
    </>
  ) : null}
</section>

    {/* ADMINISTRATOR RECOVERY CODE */}
    <section className="settings-card">
      <div className="settings-section-heading">
        <h2>Administrator Recovery Code</h2>
        <p>
          Use this code to recover your administrator username
          or reset your password if you lose access.
        </p>
      </div>

      <div className="data-backup-info">
        <div className="data-backup-icon">🔐</div>

        <div>
          <h3>Account Recovery Protection</h3>
          <p>
            Your recovery code works offline. Generating a new
            code immediately invalidates the previous code.
          </p>
        </div>
      </div>

      {recoveryMessage && (
        <div className="settings-success">
          {recoveryMessage}
        </div>
      )}

      {recoveryError && (
        <div className="settings-error">
          {recoveryError}
        </div>
      )}

      {recoveryCode && (
        <div className="recovery-code-panel">
          <strong>Your New Recovery Code</strong>

          <div className="recovery-code-value">
            {recoveryCode}
          </div>

          <p>
            Write this code down or save it in a secure
            password manager. Leaving this section will hide it.
          </p>
        </div>
      )}

      <div className="settings-footer">
        <button
          type="button"
          className="settings-save-button"
          onClick={handleGenerateRecoveryCode}
          disabled={recoveryLoading}
        >
          {recoveryLoading
            ? "Generating..."
            : recoveryCode
              ? "Generate Replacement Code"
              : "Generate Recovery Code"}
        </button>
      </div>
    </section>

    {/* CHANGE ADMINISTRATOR PASSWORD */}
    <section className="settings-card">
      <div className="settings-section-heading">
        <h2>Change Administrator Password</h2>
        <p>
          Update the password used to access OptiMate.
        </p>
      </div>

      <form onSubmit={handleChangeAdminPassword}>
        <div className="settings-form-grid">
          <div className="settings-field full-width">
            <label htmlFor="currentAdminPassword">
              Current Password
            </label>

            <input
              id="currentAdminPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={passwordSaving}
            />
          </div>

          <div className="settings-field">
            <label htmlFor="newAdminPassword">
              New Password
            </label>

            <input
              id="newAdminPassword"
              type="password"
              value={newAdminPassword}
              onChange={(e) => setNewAdminPassword(e.target.value)}
              minLength={8}
              autoComplete="new-password"
              required
              disabled={passwordSaving}
            />

            <small className="invoice-field-hint">
              Minimum 8 characters.
            </small>
          </div>

          <div className="settings-field">
            <label htmlFor="confirmAdminPassword">
              Confirm New Password
            </label>

            <input
              id="confirmAdminPassword"
              type="password"
              value={confirmAdminPassword}
              onChange={(e) => setConfirmAdminPassword(e.target.value)}
              minLength={8}
              autoComplete="new-password"
              required
              disabled={passwordSaving}
            />
          </div>
        </div>

        {securityMessage && (
          <div className="settings-success">
            {securityMessage}
          </div>
        )}

        {securityError && (
          <div className="settings-error">
            {securityError}
          </div>
        )}

        <div className="settings-footer">
          <button
            type="submit"
            className="settings-save-button"
            disabled={passwordSaving}
          >
            {passwordSaving
              ? "Updating Password..."
              : "Change Password"}
          </button>
        </div>
      </form>
    </section>

    {/* MANUAL APPLICATION LOCK */}

  </>
)}
        </main>
      </div>
    </div>
  );
}
