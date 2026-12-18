
import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("customerAPI", {
  getAll: () => ipcRenderer.invoke("customers:getAll"),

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

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;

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

    sphLeft?: number | null;
    cylLeft?: number | null;
    axisLeft?: number | null;
    addLeft?: number | null;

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

      sphLeft?: number | null;
      cylLeft?: number | null;
      axisLeft?: number | null;
      addLeft?: number | null;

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

      sphLeft?: number | null;
      cylLeft?: number | null;
      axisLeft?: number | null;
      addLeft?: number | null;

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
  // GET ALL FRAMES
  getAll: () =>
    ipcRenderer.invoke("frames:getAll"),

  // GET FRAME BY ID
  getById: (id: string) =>
    ipcRenderer.invoke("frames:getById", id),

  // CREATE FRAME
  create: (data: {
    id: string;
    brand: string;
    model: string;
  }) =>
    ipcRenderer.invoke("frames:create", data),

  // UPDATE FRAME
  update: (data: {
    id: string;
    brand?: string;
    model?: string;
    isActive?: boolean;
  }) =>
    ipcRenderer.invoke("frames:update", data),

  // CREATE FRAME VARIANT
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

  // UPDATE FRAME VARIANT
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

  // ADD OPENING STOCK
  addOpeningStock: (data: {
    frameVariantId: string;
    quantity: number;
    note?: string | null;
  }) =>
    ipcRenderer.invoke("frames:addOpeningStock", data),

  // ADJUST STOCK
  adjustStock: (data: {
    frameVariantId: string;
    quantity: number;
    note?: string | null;
  }) =>
    ipcRenderer.invoke("frames:adjustStock", data),

  // GET STOCK MOVEMENT HISTORY
  getStockHistory: (frameVariantId: string) =>
    ipcRenderer.invoke("frames:getStockHistory", frameVariantId),
});


contextBridge.exposeInMainWorld("billingAPI", {

  // GET ALL BILLS
  getAll: () =>
    ipcRenderer.invoke("billing:getAll"),

  // GET ALL BILLS FOR A CUSTOMER
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("billing:getByCustomer", customerId),

  // GET BILL BY ID
  getById: (id: string) =>
    ipcRenderer.invoke("billing:getById", id),
print: (html: string) =>
  ipcRenderer.invoke("billing:print", html),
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

contextBridge.exposeInMainWorld("historyAPI", {
  getByCustomer: (customerId: string) =>
    ipcRenderer.invoke("history:getByCustomer", customerId),
});

contextBridge.exposeInMainWorld("dashboardAPI", {
  getData: () => ipcRenderer.invoke("dashboard:getData"),
});