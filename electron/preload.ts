
import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("authAPI", {
  getStatus: () =>
    ipcRenderer.invoke("auth:getStatus"),
  getSecurityOverview: () =>
  ipcRenderer.invoke("auth:getSecurityOverview"),

  setup: (data: {
    username: string;
    password: string;
  }) =>
    ipcRenderer.invoke("auth:setup", data),

  login: (data: {
    username: string;
    password: string;
  }) =>
    ipcRenderer.invoke("auth:login", data),

  logout: () =>
    ipcRenderer.invoke("auth:logout"),

  changePassword: (data: {
    currentPassword: string;
    newPassword: string;
  }) =>
    ipcRenderer.invoke("auth:changePassword", data),

  generateRecoveryCode: () =>
    ipcRenderer.invoke("auth:generateRecoveryCode"),

  forgotUsername: (data: {
    recoveryCode: string;
  }) =>
    ipcRenderer.invoke("auth:forgotUsername", data),

  resetPassword: (data: {
    recoveryCode: string;
    newPassword: string;
  }) =>
    ipcRenderer.invoke("auth:resetPassword", data),
});

contextBridge.exposeInMainWorld("customerAPI", {
  getAll: () => ipcRenderer.invoke("customers:getAll"),

  addRegisterReference: (data: {
  customerId: string;
  financialYear: string;
  serialNo: number;
  orderDate: string;
}) => ipcRenderer.invoke("customers:addRegisterReference", data),

  create: (data: {
    id: string;
    name: string;
    phone: string;
    email?: string;
    dob?: string;
    gender?: string;
    address?: string;
    notes?: string;
  }) => ipcRenderer.invoke("customers:create", data),

  update: (data: {
    id: string;
    name: string;
    phone: string;
    email?: string;
    dob?: string;
    gender?: string;
    address?: string;
    notes?: string;
  }) => ipcRenderer.invoke("customers:update", data),

  delete: (id: string) =>
    ipcRenderer.invoke("customers:delete", id),
});

contextBridge.exposeInMainWorld("historicalRegisterAPI", {
  selectAndPreview: (financialYear: string) =>
    ipcRenderer.invoke(
      "historicalRegister:selectAndPreview",
      financialYear
    ),

  import: (data: {
    financialYear: string;
    rows: {
      sourceRow: number;
      serialNo: string | number;
      customerName: string;
      phone: string | number;
      orderDate: string;
    }[];
  }) =>
    ipcRenderer.invoke("historicalRegister:import", data),
});

contextBridge.exposeInMainWorld("eyeExaminationAPI", {
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("examinations:getByCustomer", customerId),

  getById: (id: string) =>
    ipcRenderer.invoke("examinations:getById", id),

  create: (data: {
    id: string;
    customerId: string;
    examinationDate?: string | Date | null;
    examinedBy?: string | null;
    chiefComplaints?: string | null;

    unaidedVisionRight?: string | null;
    correctedVisionRight?: string | null;
    pinholeVisionRight?: string | null;
    finalVisionRight?: string | null;

    unaidedVisionLeft?: string | null;
    correctedVisionLeft?: string | null;
    pinholeVisionLeft?: string | null;
    finalVisionLeft?: string | null;

    sphRight?: number | null;
    cylRight?: number | null;
    axisRight?: number | null;
    addRight?: number | null;

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;

    pdDistance?: number | null;
    pdNear?: number | null;
    iopRight?: number | null;
    iopLeft?: number | null;

    nearVisionRight?: string | null;
    nearVisionLeft?: string | null;

    examinationFindings?: string | null;
    recommendations?: string | null;
    followUpDate?: string | Date | null;
  }) => ipcRenderer.invoke("examinations:create", data),

  update: (data: {
    id: string;
    examinationDate?: string | Date | null;
    examinedBy?: string | null;
    chiefComplaints?: string | null;

    unaidedVisionRight?: string | null;
    correctedVisionRight?: string | null;
    pinholeVisionRight?: string | null;
    finalVisionRight?: string | null;

    unaidedVisionLeft?: string | null;
    correctedVisionLeft?: string | null;
    pinholeVisionLeft?: string | null;
    finalVisionLeft?: string | null;

    sphRight?: number | null;
    cylRight?: number | null;
    axisRight?: number | null;
    addRight?: number | null;

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;

    pdDistance?: number | null;
    pdNear?: number | null;
    iopRight?: number | null;
    iopLeft?: number | null;

    nearVisionRight?: string | null;
    nearVisionLeft?: string | null;

    examinationFindings?: string | null;
    recommendations?: string | null;
    followUpDate?: string | Date | null;
  }) => ipcRenderer.invoke("examinations:update", data),
});


contextBridge.exposeInMainWorld("prescriptionAPI", {
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("prescriptions:getByCustomer", customerId),

  getById: (id: string) =>
    ipcRenderer.invoke("prescriptions:getById", id),

  create: (data: {
    id: string;
    customerId: string;
    source: "IN_HOUSE" | "EXTERNAL";
    examinationId?: string | null;

    doctorName?: string | null;
    clinicName?: string | null;

    prescriptionDate?: string | Date;
    expiryDate?: string | Date | null;

    sphRight?: number | null;
    cylRight?: number | null;
    axisRight?: number | null;
    addRight?: number | null;
    visionRight?: string | null;

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;
    visionLeft?: string | null;

    pdDistance?: number | null;
    pdNear?: number | null;

    notes?: string | null;
  }) => ipcRenderer.invoke("prescriptions:create", data),

  update: (data: {
    id: string;
    source?: "IN_HOUSE" | "EXTERNAL";
    examinationId?: string | null;

    doctorName?: string | null;
    clinicName?: string | null;

    prescriptionDate?: string | Date;
    expiryDate?: string | Date | null;

    sphRight?: number | null;
    cylRight?: number | null;
    axisRight?: number | null;
    addRight?: number | null;
    visionRight?: string | null;

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;
    visionLeft?: string | null;

    pdDistance?: number | null;
    pdNear?: number | null;

    notes?: string | null;
  }) => ipcRenderer.invoke("prescriptions:update", data),

  delete: (id: string) =>
    ipcRenderer.invoke("prescriptions:delete", id),
});

contextBridge.exposeInMainWorld("orderAPI", {
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("orders:getByCustomer", customerId),

  getAll: () =>
    ipcRenderer.invoke("orders:getAll"),

  getById: (id: string) =>
    ipcRenderer.invoke("orders:getById", id),

    create: (data: {
    id: string;
    customerId: string;
    orderDate?: string | Date | null;
    expectedDeliveryDate?: string | Date | null;
    status?: string;
    discount?: number;
    taxAmount?: number;
    advanceAmount?: number;
    advancePaymentMethod?:
      | "Cash"
      | "UPI"
      | "Card"
      | "Bank Transfer"
      | "Other";
    advancePaymentDate?: string | Date | null;
    advanceTransactionReference?: string | null;
    notes?: string | null;

    items: Array<{
      id: string;
      prescriptionId?: string | null;
      frameType?: string | null;
      frameBrand?: string | null;
      frameModel?: string | null;
      frameColor?: string | null;
      frameSize?: string | null;
      frameVariantId?: string | null;

      lensBrand?: string | null;
      lensType?: string | null;
      lensIndex?: string | null;
      lensCoating?: string | null;

      quantity: number;
      frameUnitPrice: number;
      lensUnitPrice: number;
      unitPrice?: number;
      discount?: number;

      sphRight?: number | null;
      cylRight?: number | null;
      axisRight?: number | null;
      addRight?: number | null;
      visionRight?: string | null;

      sphLeft?: number | null;
      cylLeft?: number | null;
      axisLeft?: number | null;
      addLeft?: number | null;
      visionLeft?: string | null;

      pdDistance?: number | null;
      pdNear?: number | null;

      notes?: string | null;
    }>;
  }) => ipcRenderer.invoke("orders:create", data),

  update: (data: {
    id: string;
    orderDate?: string | Date | null;
    expectedDeliveryDate?: string | Date | null;
    status?: string;
    discount?: number;
    taxAmount?: number;
    notes?: string | null;

    items?: Array<{
      id: string;
      prescriptionId?: string | null;
frameType?: string | null;
      frameBrand?: string | null;
      frameModel?: string | null;
      frameColor?: string | null;
      frameSize?: string | null;
      frameVariantId?: string | null;

      lensBrand?: string | null;
      lensType?: string | null;
      lensIndex?: string | null;
      lensCoating?: string | null;

      quantity: number;
      frameUnitPrice: number;
      lensUnitPrice: number;
      unitPrice?: number;
      discount?: number;

      sphRight?: number | null;
      cylRight?: number | null;
      axisRight?: number | null;
      addRight?: number | null;
      visionRight?: string | null;

      sphLeft?: number | null;
      cylLeft?: number | null;
      axisLeft?: number | null;
      addLeft?: number | null;
      visionLeft?: string | null;

      pdDistance?: number | null;
      pdNear?: number | null;

      notes?: string | null;
    }>;
  }) => ipcRenderer.invoke("orders:update", data),

    addPayment: (data: {
    id: string;
    orderId: string;
    amount: number;
    paymentMethod:
      | "Cash"
      | "UPI"
      | "Card"
      | "Bank Transfer"
      | "Other";
    paymentDate?: string | Date | null;
    transactionReference?: string | null;
    notes?: string | null;
  }) => ipcRenderer.invoke("orders:addPayment", data),

  updateStatus: (data: {
    id: string;
    status: string;
  }) => ipcRenderer.invoke("orders:updateStatus", data),

  delete: (id: string) =>
    ipcRenderer.invoke("orders:delete", id),
});


contextBridge.exposeInMainWorld("frameAPI", {
  // ==========================================
  // FRAMES
  // ==========================================

  getAll: () =>
    ipcRenderer.invoke("frames:getAll"),

  getById: (id: string) =>
    ipcRenderer.invoke("frames:getById", id),

  create: (data: {
    id: string;
    brand: string;
    model: string;
    frameType?: "SD" | "TP" | "SUPRA";
  }) =>
    ipcRenderer.invoke("frames:create", data),

  update: (data: {
    id: string;
    brand?: string;
    model?: string;
    frameType?: "SD" | "TP" | "SUPRA";
    isActive?: boolean;
  }) =>
    ipcRenderer.invoke("frames:update", data),

  // ==========================================
  // FRAME VARIANTS
  // ==========================================

  createVariant: (data: {
    id: string;
    frameId: string;
    color: string;
    size: string;
    purchasePrice: number;
    sellingPrice: number;
    reorderLevel?: number;
  }) =>
    ipcRenderer.invoke("frames:createVariant", data),

  updateVariant: (data: {
    id: string;
    color?: string;
    size?: string;
    purchasePrice?: number;
    sellingPrice?: number;
    reorderLevel?: number;
    isActive?: boolean;
  }) =>
    ipcRenderer.invoke("frames:updateVariant", data),

  // ==========================================
  // STOCK MANAGEMENT
  // ==========================================

  addOpeningStock: (data: {
    frameVariantId: string;
    quantity: number;
    note?: string | null;
  }) =>
    ipcRenderer.invoke("frames:addOpeningStock", data),

  adjustStock: (data: {
    frameVariantId: string;
    quantity: number;
    note?: string | null;
  }) =>
    ipcRenderer.invoke("frames:adjustStock", data),

  getStockHistory: (frameVariantId: string) =>
    ipcRenderer.invoke("frames:getStockHistory", frameVariantId),

  // ==========================================
  // FRAME SUPPLIERS
  // ==========================================

  getSuppliers: (activeOnly = false) =>
    ipcRenderer.invoke("frames:getSuppliers", activeOnly),

  createSupplier: (data: {
    id?: string;
    name: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("frames:createSupplier", data),

  updateSupplier: (data: {
    id: string;
    name?: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
    isActive?: boolean;
  }) =>
    ipcRenderer.invoke("frames:updateSupplier", data),

  // ==========================================
  // FRAME PURCHASES
  // ==========================================

  createPurchase: (data: {
    id?: string;
    purchaseNumber?: string;
    frameId: string;
    frameVariantId: string;
    supplierId: string;
    purchaseDate?: string | Date | null;
    invoiceNumber?: string | null;
    quantity: number;
    unitCost: number;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("frames:createPurchase", data),

  getPurchases: (filters?: {
    frameId?: string;
    frameVariantId?: string;
    supplierId?: string;
  }) =>
    ipcRenderer.invoke("frames:getPurchases", filters),

  getPurchaseById: (id: string) =>
    ipcRenderer.invoke("frames:getPurchaseById", id),

  // ==========================================
  // FRAME SALES HISTORY
  // ==========================================

  getSalesHistory: (filters?: {
    frameVariantId?: string;
    frameId?: string;
  }) =>
    ipcRenderer.invoke("frames:getSalesHistory", filters),
});



contextBridge.exposeInMainWorld("billingAPI", {

  generateWhatsAppPdf: (data: {
  html: string;
  fileName: string;
}) =>
  ipcRenderer.invoke("billing:generateWhatsAppPdf", data),

  attachWhatsAppPdf: (filePath: string) =>
  ipcRenderer.invoke("billing:attachWhatsAppPdf", filePath),

  // GET ALL BILLS
  getAll: () =>
    ipcRenderer.invoke("billing:getAll"),

  // GET ALL BILLS FOR A CUSTOMER
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("billing:getByCustomer", customerId),

  // GET BILL BY ID
  getById: (id: string) =>
    ipcRenderer.invoke("billing:getById", id),
print: (html: string, pageSize: "A4" | "A5") =>
  ipcRenderer.invoke("billing:print", html, pageSize),
  // CREATE BILL
  create: (data: {
    id: string;
    customerId: string;
    orderIds: string[];
    additionalDiscount?: number;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("billing:create", data),

  // ADD PAYMENT
    addPayment: (data: {
    id: string;
    billId: string;
    orderId?: string | null;
    amount: number;
    paymentMethod: string;
    paymentDate?: string | Date | null;
    transactionReference?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("billing:addPayment", data),

       // EXPORT BILL AS PDF
  exportPdf: (data: {
    html: string;
    fileName: string;
  }) =>
    ipcRenderer.invoke("billing:exportPdf", data),

  // OPEN WHATSAPP WITH CUSTOMER BILL MESSAGE
  openWhatsApp: (data: {
    phone: string;
    message: string;
  }) =>
    ipcRenderer.invoke("billing:openWhatsApp", data),
});
contextBridge.exposeInMainWorld("shopProfileAPI", {
  get: () => ipcRenderer.invoke("shopProfile:get"),

  save: (data: {
    shopName: string;
    address?: string | null;
    mobile1?: string | null;
    mobile2?: string | null;
    whatsapp1?: string | null;
    whatsapp2?: string | null;
    email?: string | null;
    gstin?: string | null;
  }) => ipcRenderer.invoke("shopProfile:save", data),

  uploadLogo: () => ipcRenderer.invoke("shopProfile:uploadLogo"),
});


contextBridge.exposeInMainWorld("invoiceSettingsAPI", {
  get: () =>
    ipcRenderer.invoke("invoiceSettings:get"),

  save: (data: {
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
  }) =>
    ipcRenderer.invoke("invoiceSettings:save", data),
});

contextBridge.exposeInMainWorld("orderNumberSettingsAPI", {
  get: () =>
    ipcRenderer.invoke("orderNumberSettings:get"),

  save: (data: {
    prefix: string;
    numberDigits: number;
    startingNumber: number;
  }) =>
    ipcRenderer.invoke("orderNumberSettings:save", data),
});

contextBridge.exposeInMainWorld("generalSettingsAPI", {
  get: () =>
    ipcRenderer.invoke("generalSettings:get"),

  save: (data: {
    dateFormat: string;
    appointmentDurationMinutes: number;
    lowStockThreshold: number;
    dashboardDateRange: string;
  }) =>
    ipcRenderer.invoke("generalSettings:save", data),
});

contextBridge.exposeInMainWorld("historyAPI", {
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("history:getByCustomer", customerId),
});

contextBridge.exposeInMainWorld("dashboardAPI", {
  getData: () => ipcRenderer.invoke("dashboard:getData"),
});

contextBridge.exposeInMainWorld("appointmentAPI", {
  // GET ALL APPOINTMENTS
  getAll: () =>
    ipcRenderer.invoke("appointments:getAll"),

  // GET APPOINTMENTS BY CUSTOMER
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("appointments:getByCustomer", customerId),

  // GET APPOINTMENT BY ID
  getById: (id: string) =>
    ipcRenderer.invoke("appointments:getById", id),

  // CREATE APPOINTMENT
  create: (data: {
    id: string;
    appointmentNumber: string;
    customerId: string;
    appointmentDate: string | Date;
    endDate: string | Date;
    appointmentType: string;
    status?: string;
    reason?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("appointments:create", data),

  // UPDATE / RESCHEDULE
  update: (data: {
    id: string;
    appointmentDate?: string | Date;
    endDate?: string | Date;
    appointmentType?: string;
    status?: string;
    reason?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("appointments:update", data),

  // UPDATE STATUS
  updateStatus: (data: {
    id: string;
    status: string;
  }) =>
    ipcRenderer.invoke("appointments:updateStatus", data),

  // DELETE APPOINTMENT
  delete: (id: string) =>
    ipcRenderer.invoke("appointments:delete", id),
});


contextBridge.exposeInMainWorld("laboratoryAPI", {
  // LABORATORY MANAGEMENT
  getAllLaboratories: () =>
    ipcRenderer.invoke("laboratories:getAll"),

  getActiveLaboratories: () =>
    ipcRenderer.invoke("laboratories:getActive"),

  createLaboratory: (data: {
    id: string;
    name: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("laboratories:create", data),

  updateLaboratory: (data: {
    id: string;
    name?: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    notes?: string | null;
    isActive?: boolean;
  }) =>
    ipcRenderer.invoke("laboratories:update", data),

  updateLaboratoryStatus: (data: {
    id: string;
    isActive: boolean;
  }) =>
    ipcRenderer.invoke("laboratories:updateStatus", data),

  // LABORATORY JOBS
  getAllJobs: () =>
    ipcRenderer.invoke("laboratoryJobs:getAll"),

  getJobsByOrder: (orderId: string) =>
    ipcRenderer.invoke("laboratoryJobs:getByOrder", orderId),

  getJobById: (id: string) =>
    ipcRenderer.invoke("laboratoryJobs:getById", id),

  createJob: (data: {
    id: string;
    orderId: string;
    orderItemId?: string | null;
    laboratoryId: string;
    expectedReturnDate?: string | Date | null;
    status?: string;
    labCharges?: number;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("laboratoryJobs:create", data),

  updateJob: (data: {
    id: string;
    laboratoryId?: string;
    orderItemId?: string | null;
    expectedReturnDate?: string | Date | null;
    labCharges?: number;
    notes?: string | null;
    qualityCheckNotes?: string | null;
  }) =>
    ipcRenderer.invoke("laboratoryJobs:update", data),

  updateJobStatus: (data: {
    id: string;
    status: string;
    remarks?: string | null;
  }) =>
    ipcRenderer.invoke("laboratoryJobs:updateStatus", data),

  deleteJob: (id: string) =>
    ipcRenderer.invoke("laboratoryJobs:delete", id),
});


contextBridge.exposeInMainWorld("lensPurchaseAPI", {
  // SUPPLIERS
  getAllSuppliers: () =>
    ipcRenderer.invoke("lensSuppliers:getAll"),

  getActiveSuppliers: () =>
    ipcRenderer.invoke("lensSuppliers:getActive"),

  createSupplier: (data: {
    id: string;
    name: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensSuppliers:create", data),

  updateSupplier: (data: {
    id: string;
    name?: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensSuppliers:update", data),

  updateSupplierStatus: (data: {
    id: string;
    isActive: boolean;
  }) =>
    ipcRenderer.invoke("lensSuppliers:updateStatus", data),

  // LENS PURCHASES
  getAllPurchases: () =>
    ipcRenderer.invoke("lensPurchases:getAll"),

  getPurchasesByOrder: (orderId: string) =>
    ipcRenderer.invoke("lensPurchases:getByOrder", orderId),

  getPurchaseById: (id: string) =>
    ipcRenderer.invoke("lensPurchases:getById", id),

  createPurchase: (data: {
    id?: string;
    orderId: string;
    orderItemId: string;
    supplierId?: string | null;
    lensBrand?: string | null;
    lensModel?: string | null;
    lensType?: string | null;
    lensIndex?: string | null;
    lensCoating?: string | null;
    quantity?: number;
    unitCost?: number;
    expectedArrivalDate?: string | Date | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensPurchases:create", data),

  updatePurchase: (data: {
    id: string;
    supplierId?: string | null;
    lensBrand?: string | null;
    lensModel?: string | null;
    lensType?: string | null;
    lensIndex?: string | null;
    lensCoating?: string | null;
    quantity?: number;
    unitCost?: number;
    expectedArrivalDate?: string | Date | null;
    receivedDate?: string | Date | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensPurchases:update", data),

  updatePurchaseStatus: (data: {
    id: string;
    status:
      | "Not Ordered"
      | "Ordered"
      | "Received"
      | "Sent to Lab"
      | "Completed"
      | "Cancelled";
  }) =>
    ipcRenderer.invoke("lensPurchases:updateStatus", data),

  // SUPPLIER BILLS
  getAllSupplierBills: () =>
    ipcRenderer.invoke("lensSupplierBills:getAll"),

  getSupplierBillsBySupplier: (supplierId: string) =>
    ipcRenderer.invoke("lensSupplierBills:getBySupplier", supplierId),

  getSupplierBillById: (id: string) =>
    ipcRenderer.invoke("lensSupplierBills:getById", id),

  createSupplierBill: (data: {
    supplierId: string;
    invoiceNumber: string;
    billDate: string | Date;
    dueDate?: string | Date | null;
    purchaseIds: string[];
    taxAmount?: number;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensSupplierBills:create", data),

  updateSupplierBillStatus: (data: {
    id: string;
    status: "Draft" | "Received" | "Cancelled";
  }) =>
    ipcRenderer.invoke("lensSupplierBills:updateStatus", data),

  // SUPPLIER PAYMENTS
  getSupplierPaymentsByBill: (billId: string) =>
    ipcRenderer.invoke("lensSupplierPayments:getByBill", billId),

  createSupplierPayment: (data: {
    billId: string;
    amount: number;
    paymentMethod:
      | "Cash"
      | "UPI"
      | "Card"
      | "Bank Transfer"
      | "Other";
    paymentDate?: string | Date | null;
    transactionReference?: string | null;
    notes?: string | null;
  }) =>
    ipcRenderer.invoke("lensSupplierPayments:create", data),

  deleteSupplierPayment: (id: string) =>
    ipcRenderer.invoke("lensSupplierPayments:delete", id),
});

contextBridge.exposeInMainWorld("reportsAPI", {
  exportPdf: (data: {
    html: string;
    fileName: string;
  }) => ipcRenderer.invoke("reports:exportPdf", data),
});


contextBridge.exposeInMainWorld("dataManagementAPI", {
  createBackup: () =>
    ipcRenderer.invoke("dataManagement:createBackup"),

  restoreBackup: () =>
    ipcRenderer.invoke("dataManagement:restoreBackup"),

  checkIntegrity: () =>
    ipcRenderer.invoke("dataManagement:checkIntegrity"),
});
