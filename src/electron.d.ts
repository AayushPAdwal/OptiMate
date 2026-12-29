
export {};

type CustomerInput = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  dob?: string;
  gender?: string;
  address?: string;
  notes?: string;
};

type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  dob: string | null;
  gender: string | null;
  address: string | null;
  notes: string | null;
  createdAt: string;
};

type EyeExaminationInput = {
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
};

type EyeExaminationUpdateInput = {
  id: string;
} & Partial<Omit<EyeExaminationInput, "id" | "customerId">>;

export type EyeExamination = {
  id: string;
  customerId: string;
  examinationDate: Date;
  examinedBy: string | null;
  chiefComplaints: string | null;
  unaidedVisionRight: string | null;
  correctedVisionRight: string | null;
  pinholeVisionRight: string | null;
  finalVisionRight: string | null;
  unaidedVisionLeft: string | null;
  correctedVisionLeft: string | null;
  pinholeVisionLeft: string | null;
  finalVisionLeft: string | null;
  sphRight: number | null;
  cylRight: number | null;
  axisRight: number | null;
  addRight: number | null;
  sphLeft: number | null;
  cylLeft: number | null;
  axisLeft: number | null;
  addLeft: number | null;
  pdDistance: number | null;
  pdNear: number | null;
  iopRight: number | null;
  iopLeft: number | null;
  nearVisionRight: string | null;
  nearVisionLeft: string | null;
  examinationFindings: string | null;
  recommendations: string | null;
  followUpDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

type PrescriptionInput = {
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
};

type PrescriptionUpdateInput = {
  id: string;
} & Partial<Omit<PrescriptionInput, "id" | "customerId">>;

export type Prescription = {
  id: string;
  customerId: string;
  source: "IN_HOUSE" | "EXTERNAL";
  examinationId: string | null;
  doctorName: string | null;
  clinicName: string | null;
  prescriptionDate: Date;
  expiryDate: Date | null;
  sphRight: number | null;
  cylRight: number | null;
  axisRight: number | null;
  addRight: number | null;
  visionRight: string | null;
  sphLeft: number | null;
  cylLeft: number | null;
  axisLeft: number | null;
  addLeft: number | null;
  visionLeft: string | null;
  pdDistance: number | null;
  pdNear: number | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

type OrderItemInput = {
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

  // Separate customer-specific price snapshots
  frameUnitPrice: number;
  lensUnitPrice: number;

  // Legacy field retained for compatibility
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
};

type CreateOrderInput = {
  id: string;
  customerId: string;
  orderDate?: string | Date | null;
  expectedDeliveryDate?: string | Date | null;
  status?: string;
  discount?: number;
  taxAmount?: number;

  advanceAmount?: number;
  advancePaymentMethod?: PaymentMethod;
  advancePaymentDate?: string | Date | null;
  advanceTransactionReference?: string | null;

  notes?: string | null;
  items: OrderItemInput[];
};
type UpdateOrderInput = {
  id: string;
  orderDate?: string | Date | null;
  expectedDeliveryDate?: string | Date | null;
  status?: string;
  discount?: number;
  taxAmount?: number;
  notes?: string | null;
  items?: OrderItemInput[];
};

type OrderItem = OrderItemInput & {
  prescriptionId: string | null;
frameType: string | null;
visionRight: string | null;
visionLeft: string | null;
  frameBrand: string | null;
  frameModel: string | null;
  frameColor: string | null;
  frameSize: string | null;
  frameVariantId: string | null;

  lensBrand: string | null;
  lensType: string | null;
  lensIndex: string | null;
  lensCoating: string | null;

  frameTotal: number;
  lensTotal: number;

  // Database legacy field
  unitPrice: number;

  discount: number;
  totalPrice: number;

  createdAt: Date;
  updatedAt: Date;
};

type SpectacleOrder = {
  id: string;
  orderNumber: string;
  customerId: string;
  orderDate: Date;
  expectedDeliveryDate: Date | null;
  status: string;
  subtotal: number;
  discount: number;
  taxAmount: number;
  totalAmount: number;
  advanceAmount: number;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
  payments?: Payment[];
};
type SpectacleOrderWithCustomer = SpectacleOrder & {
  customer: Customer;
};



// FRAME INVENTORY TYPES

export type FrameType = "SD" | "TP" | "SUPRA";

export type Frame = {
  id: string;
  brand: string;
  frameType: FrameType;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  variants?: FrameVariant[];
};

export type FrameVariant = {
  id: string;
  frameId: string;
  model: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  physicalQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderLevel: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  frame?: Frame;
};

export type FrameStockMovement = {
  id: string;
  frameVariantId: string;
  movementType: string;
  quantity: number;
  note: string | null;
  referenceId: string | null;
  createdAt: Date;
};

export type FrameSupplier = {
  id: string;
  name: string;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  gstin: string | null;
  notes: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type FramePurchase = {
  id: string;
  purchaseNumber: string;
  frameId: string;
  frameVariantId: string;
  supplierId: string;
  purchaseDate: Date;
  invoiceNumber: string | null;
  quantity: number;
  unitCost: number;
  totalCost: number;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  frame?: Frame;
  frameVariant?: FrameVariant;
  supplier?: FrameSupplier;
};

export type FrameSalesHistory = {
  id: string;
  orderId: string;
  orderNumber: string;
  orderDate: Date;
  orderStatus: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  frameVariantId: string;
  frameBrand: string;
  frameModel: string;
  frameColor: string;
  frameSize: string;
  quantity: number;
  sellingPrice: number;
  totalPrice: number;
};

export type CreateFrameInput = {
  id: string;
  brand: string;
  frameType?: FrameType;
};

export type UpdateFrameInput = {
  id: string;
  brand?: string;
  frameType?: FrameType;
  isActive?: boolean;
};

export type CreateFrameVariantInput = {
  id: string;
  frameId: string;
  model: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  reorderLevel?: number;
};

export type UpdateFrameVariantInput = {
  id: string;
  model?: string;
  color?: string;
  size?: string;
  purchasePrice?: number;
  sellingPrice?: number;
  reorderLevel?: number;
  isActive?: boolean;
};

export type FrameStockInput = {
  frameVariantId: string;
  quantity: number;
  note?: string | null;
};




type CreateBillInput = {
  id: string;
  customerId: string;
  orderIds: string[];
  additionalDiscount?: number;
  notes?: string | null;
};

type AddPaymentInput = {
  id: string;
  billId: string;
  orderId?: string | null;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate?: string | Date | null;
  transactionReference?: string | null;
  notes?: string | null;
};
type AddOrderPaymentInput = {
  id: string;
  orderId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate?: string | Date | null;
  transactionReference?: string | null;
  notes?: string | null;
};
type Payment = {
  id: string;
  billId: string | null;
  orderId: string | null;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate: Date | string;
  transactionReference: string | null;
  notes: string | null;
  createdAt: Date | string;
};

type BillOrder = {
  id: string;
  billId: string;
  orderId: string;
  orderNumberSnapshot: string;
  orderSubtotal: number;
  orderDiscount: number;
  orderTaxAmount: number;
  orderTotalAmount: number;
  createdAt: Date;
  order: SpectacleOrder;
};

type Bill = {
  id: string;
  billNumber: string;
  customerId: string;
  billDate: Date;
  dueDate: Date | null;
  subtotal: number;
  orderDiscount: number;
  additionalDiscount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  status: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  customer: Customer;
  orders: BillOrder[];
  payments: Payment[];
};

type BillWithSummary = Bill & {
  paidAmount: number;
  balanceAmount: number;
  paymentStatus: string;
};
type PaymentMethod =
  | "Cash"
  | "UPI"
  | "Card"
  | "Bank Transfer"
  | "Other"
  | "Not specified";

  type Appointment = {
  id: string;
  appointmentNumber: string;
  customerId: string;
  appointmentDate: Date;
  endDate: Date;
  appointmentType: string;
  status: string;
  reason: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  customer?: Customer;
};

type AppointmentInput = {
  id: string;
  appointmentNumber: string;
  customerId: string;
  appointmentDate: string | Date;
  endDate: string | Date;
  appointmentType: string;
  status?: string;
  reason?: string | null;
  notes?: string | null;
};

type AppointmentUpdateInput = {
  id: string;
  appointmentDate?: string | Date;
  endDate?: string | Date;
  appointmentType?: string;
  status?: string;
  reason?: string | null;
  notes?: string | null;
};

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


type Laboratory = {
  id: string;
  name: string;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

type LaboratoryInput = {
  id: string;
  name: string;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  notes?: string | null;
};

type LaboratoryUpdateInput = {
  id: string;
  name?: string;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  notes?: string | null;
};

type LaboratoryJobStatus =
  | "Pending"
  | "Sent to Lab"
  | "In Progress"
  | "Received"
  | "Quality Check"
  | "Completed"
  | "Cancelled";

type LaboratoryJobInput = {
  id: string;
  orderId: string;
  orderItemId?: string | null;
  laboratoryId: string;
  sentDate?: string | Date | null;
  expectedReturnDate?: string | Date | null;
  status?: LaboratoryJobStatus;
  labCharges?: number;
  notes?: string | null;
};

type LaboratoryJobUpdateInput = {
  id: string;
  orderId?: string;
  orderItemId?: string | null;
  laboratoryId?: string;
  sentDate?: string | Date | null;
  expectedReturnDate?: string | Date | null;
  status?: LaboratoryJobStatus;
  labCharges?: number;
  notes?: string | null;
  qualityCheckNotes?: string | null;
};

type LaboratoryJob = {
  id: string;
  jobNumber: string;
  orderId: string;
  orderItemId: string | null;
  laboratoryId: string;
  sentDate: Date | null;
  expectedReturnDate: Date | null;
  receivedDate: Date | null;
  status: LaboratoryJobStatus;
  labCharges: number;
  notes: string | null;
  qualityCheckNotes: string | null;
  createdAt: Date;
  updatedAt: Date;
  laboratory?: Laboratory;
  order?: SpectacleOrderWithCustomer;
  orderItem?: OrderItem | null;
  history?: LaboratoryJobHistory[];
};

type LaboratoryJobHistory = {
  id: string;
  laboratoryJobId: string;
  previousStatus: string | null;
  newStatus: string;
  remarks: string | null;
  changedAt: Date;
};


type LensPurchaseStatus =
  | "Not Ordered"
  | "Ordered"
  | "Received"
  | "Sent to Lab"
  | "Completed"
  | "Cancelled";

type LensSupplier = {
  id: string;
  name: string;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  gstin: string | null;
  notes: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

type LensPurchase = {
  id: string;
  purchaseNumber: string;
  orderId: string;
  orderItemId: string;
  supplierId: string | null;

  lensBrand: string | null;
  lensModel: string | null;
  lensType: string | null;
  lensIndex: string | null;
  lensCoating: string | null;

  sphRight: number | null;
  cylRight: number | null;
  axisRight: number | null;
  addRight: number | null;

  sphLeft: number | null;
  cylLeft: number | null;
  axisLeft: number | null;
  addLeft: number | null;

  pdDistance: number | null;
  pdNear: number | null;

  quantity: number;
  unitCost: number;
  totalCost: number;

  status: LensPurchaseStatus;

  orderDate: Date | null;
  expectedArrivalDate: Date | null;
  receivedDate: Date | null;

  notes: string | null;
  createdAt: Date;
  updatedAt: Date;

  supplier?: LensSupplier | null;
  order?: SpectacleOrderWithCustomer;
  orderItem?: OrderItem;
  supplierBills?: {
    id: string;
    billId: string;
    purchaseId: string;
    quantity: number;
    unitCost: number;
    totalCost: number;
    bill: LensSupplierBill;
  }[];
};

type LensSupplierBill = {
  id: string;
  billNumber: string;
  invoiceNumber: string;
  supplierId: string;
  billDate: Date;
  dueDate: Date | null;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  status: "Draft" | "Received" | "Cancelled";
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;

  supplier?: LensSupplier;

  purchases?: {
    id: string;
    billId: string;
    purchaseId: string;
    quantity: number;
    unitCost: number;
    totalCost: number;
    purchase: LensPurchase;
  }[];

  payments?: LensSupplierPayment[];
  paidAmount?: number;
  balanceAmount?: number;
};

type LensSupplierPayment = {
  id: string;
  billId: string;
  amount: number;
  paymentMethod: string;
  paymentDate: Date;
  transactionReference: string | null;
  notes: string | null;
  createdAt: Date;
};


declare global {
  interface Window {
    
        authAPI: {
      getStatus: () => Promise<{
        setupRequired: boolean;
        authenticated: boolean;
      }>;

      setup: (data: {
        username: string;
        password: string;
      }) => Promise<{ success: boolean }>;

      login: (data: {
        username: string;
        password: string;
      }) => Promise<{ success: boolean }>;

      logout: () => Promise<{ success: boolean }>;

      changePassword: (data: {
        currentPassword: string;
        newPassword: string;
      }) => Promise<{ success: boolean }>;

      generateRecoveryCode: () => Promise<{
  success: boolean;
  recoveryCode: string;
}>;

forgotUsername: (data: {
  recoveryCode: string;
}) => Promise<{
  success: boolean;
  username: string;
}>;

resetPassword: (data: {
  recoveryCode: string;
  newPassword: string;
}) => Promise<{
  success: boolean;
  recoveryCode: string;
}>;

getSecurityOverview: () => Promise<{
  username: string;
  authenticationEnabled: boolean;
  sessionAuthenticated: boolean;
  recoveryCodeConfigured: boolean;
  passwordChangedAt: Date | string;
}>;
    };

    customerAPI: {
      getAll: () => Promise<Customer[]>;
      create: (data: CustomerInput) => Promise<unknown>;
      update: (data: CustomerInput) => Promise<unknown>;
      delete: (id: string) => Promise<unknown>;
      addRegisterReference: (data: {
  customerId: string;
  financialYear: string;
  serialNo: number;
  orderDate: string;
}) => Promise<{
  success: boolean;
  reference: {
    id: string;
    customerId: string;
    financialYear: string;
    serialNo: number;
    orderDate: Date;
    createdAt: Date;
  };
}>;
    };

   historicalRegisterAPI: {
  selectAndPreview: (financialYear: string) => Promise<{
    cancelled: boolean;
    fileName?: string;
    financialYear?: string;
    rows: {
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
    }[];
  }>;

  import: (data: {
    financialYear: string;
    rows: {
      sourceRow: number;
      serialNo: string | number;
      customerName: string;
      phone: string | number;
      orderDate: string;
    }[];
  }) => Promise<{
    success: boolean;
    financialYear: string;
    totalEntries: number;
    createdCustomers: number;
    reusedCustomers: number;
    createdReferences: number;
    skippedReferences: number;
  }>;
};

    eyeExaminationAPI: {
      getByCustomer: (customerId: string) => Promise<EyeExamination[]>;
      getById: (id: string) => Promise<EyeExamination | null>;
      create: (data: EyeExaminationInput) => Promise<EyeExamination>;
      update: (data: EyeExaminationUpdateInput) => Promise<EyeExamination>;
    };

    prescriptionAPI: {
      getByCustomer: (customerId: string) => Promise<Prescription[]>;
      getById: (id: string) => Promise<Prescription | null>;
      create: (data: PrescriptionInput) => Promise<Prescription>;
      update: (data: PrescriptionUpdateInput) => Promise<Prescription>;
      delete: (id: string) => Promise<Prescription>;
    };

    orderAPI: {
      getByCustomer: (customerId: string) => Promise<SpectacleOrder[]>;
      getAll: () => Promise<SpectacleOrderWithCustomer[]>;
      getById: (id: string) => Promise<SpectacleOrder | null>;
      create: (data: CreateOrderInput) => Promise<SpectacleOrder>;
      update: (data: UpdateOrderInput) => Promise<SpectacleOrder>;
      updateStatus: (data: { id: string; status: string }) => Promise<unknown>;
      delete: (id: string) => Promise<unknown>;
      addPayment: (
  data: AddOrderPaymentInput
) => Promise<SpectacleOrder>;
    };

    
frameAPI: {
  // FRAMES
  getAll: () => Promise<Frame[]>;
  getById: (id: string) => Promise<Frame | null>;
  create: (data: CreateFrameInput) => Promise<Frame>;
  update: (data: UpdateFrameInput) => Promise<Frame>;

  // VARIANTS
  createVariant: (data: CreateFrameVariantInput) => Promise<FrameVariant>;
  updateVariant: (data: UpdateFrameVariantInput) => Promise<FrameVariant>;

  // STOCK
  addOpeningStock: (data: FrameStockInput) => Promise<FrameVariant>;
  adjustStock: (data: FrameStockInput) => Promise<FrameVariant>;
  getStockHistory: (frameVariantId: string) => Promise<FrameStockMovement[]>;

  // SUPPLIERS
  getSuppliers: (activeOnly?: boolean) => Promise<FrameSupplier[]>;
  createSupplier: (data: {
    id?: string;
    name: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) => Promise<FrameSupplier>;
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
  }) => Promise<FrameSupplier>;

  // PURCHASES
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
  }) => Promise<FramePurchase>;
  getPurchases: (filters?: {
    frameId?: string;
    frameVariantId?: string;
    supplierId?: string;
  }) => Promise<FramePurchase[]>;
  getPurchaseById: (id: string) => Promise<FramePurchase | null>;

  // SALES HISTORY
  getSalesHistory: (filters?: {
    frameVariantId?: string;
    frameId?: string;
  }) => Promise<FrameSalesHistory[]>;
};



    billingAPI: {
      generateWhatsAppPdf: (data: {
  html: string;
  fileName: string;
}) => Promise<{
  success: boolean;
  filePath: string;
}>;

attachWhatsAppPdf: (filePath: string) => Promise<{
  success: boolean;
}>;

getAll: () => Promise<BillWithSummary[]>;

      getByCustomer: (
        customerId: string
      ) => Promise<BillWithSummary[]>;

      getById: (
        id: string
      ) => Promise<BillWithSummary | null>;

      create: (
        data: CreateBillInput
      ) => Promise<BillWithSummary>;

     addPayment: (
  data: AddPaymentInput
) => Promise<BillWithSummary>;

print: (
  html: string,
  pageSize: "A4" | "A5"
) => Promise<unknown>;
exportPdf: (data: {
  html: string;
  fileName: string;
}) => Promise<{
  canceled: boolean;
  filePath?: string;
}>;
openWhatsApp: (data: {
  phone: string;
  message: string;
}) => Promise<{ success: boolean }>;

    };

shopProfileAPI: {
  get: () => Promise<ShopProfile | null>;
  save: (data: ShopProfileInput) => Promise<ShopProfile>;
  uploadLogo: () => Promise<{
    canceled: boolean;
    profile?: ShopProfile;
  }>;
};

invoiceSettingsAPI: {
  get: () => Promise<InvoiceSettings>;

  save: (
    data: InvoiceSettingsInput
  ) => Promise<InvoiceSettings>;
};

orderNumberSettingsAPI: {
  get: () => Promise<OrderNumberSettings>;

  save: (
    data: OrderNumberSettingsInput
  ) => Promise<OrderNumberSettings>;
};

generalSettingsAPI: {
  get: () => Promise<GeneralSettings>;
  save: (data: GeneralSettingsInput) => Promise<GeneralSettings>;
};

historyAPI: {
  getByCustomer: (
    customerId: string
  ) => Promise<CustomerHistoryItem[]>;
};

dashboardAPI: {
  getData: () => Promise<{
    summary: {
      selectedPeriodSales: number;
      newCustomers: number;
      todayExaminations: number;
      pendingOrders: number;
      totalOrders: number;
      pendingBillBalance: number;
      pendingBillsCount: number;
    };

    dashboardDateRange: "TODAY" | "THIS_WEEK" | "THIS_MONTH" | "THIS_YEAR";

    salesOverview: {
      date: string;
      label: string;
      amount: number;
    }[];

    recentOrders: {
      id: string;
      orderNumber: string;
      orderDate: Date;
      status: string;
      total: number;
      customer: {
        name: string;
        phone: string;
      };
    }[];

    lowStockFrames: {
      id: string;
      brand: string;
      model: string;
      color: string;
      size: string;
      availableQuantity: number;
      reorderLevel: number;
    }[];
  }>;
};


    appointmentAPI: {
      getAll: () => Promise<Appointment[]>;
      getByCustomer: (customerId: string) => Promise<Appointment[]>;
      getById: (id: string) => Promise<Appointment | null>;
      create: (data: AppointmentInput) => Promise<Appointment>;
      update: (data: AppointmentUpdateInput) => Promise<Appointment>;
      updateStatus: (data: {
        id: string;
        status: string;
      }) => Promise<Appointment>;
      delete: (id: string) => Promise<Appointment>;
    };


laboratoryAPI: {
  getAllLaboratories: () => Promise<Laboratory[]>;
  getActiveLaboratories: () => Promise<Laboratory[]>;
  createLaboratory: (data: LaboratoryInput) => Promise<Laboratory>;
  updateLaboratory: (data: LaboratoryUpdateInput) => Promise<Laboratory>;
  updateLaboratoryStatus: (data: {
    id: string;
    isActive: boolean;
  }) => Promise<Laboratory>;

  getAllJobs: () => Promise<LaboratoryJob[]>;
  getJobsByOrder: (orderId: string) => Promise<LaboratoryJob[]>;
  getJobById: (id: string) => Promise<LaboratoryJob | null>;
  createJob: (data: LaboratoryJobInput) => Promise<LaboratoryJob>;
  updateJob: (data: LaboratoryJobUpdateInput) => Promise<LaboratoryJob>;
  updateJobStatus: (data: {
    id: string;
    status: LaboratoryJobStatus;
    remarks?: string | null;
  }) => Promise<LaboratoryJob>;
  deleteJob: (id: string) => Promise<LaboratoryJob>;
};


lensPurchaseAPI: {
  // SUPPLIERS
  getAllSuppliers: () => Promise<LensSupplier[]>;
  getActiveSuppliers: () => Promise<LensSupplier[]>;

  createSupplier: (data: {
    id: string;
    name: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) => Promise<LensSupplier>;

  updateSupplier: (data: {
    id: string;
    name?: string;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    gstin?: string | null;
    notes?: string | null;
  }) => Promise<LensSupplier>;

  updateSupplierStatus: (data: {
    id: string;
    isActive: boolean;
  }) => Promise<LensSupplier>;

  // LENS PURCHASES
  getAllPurchases: () => Promise<LensPurchase[]>;
  getPurchasesByOrder: (orderId: string) => Promise<LensPurchase[]>;
  getPurchaseById: (id: string) => Promise<LensPurchase | null>;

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
  }) => Promise<LensPurchase>;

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
  }) => Promise<LensPurchase>;

  updatePurchaseStatus: (data: {
    id: string;
    status: LensPurchaseStatus;
  }) => Promise<LensPurchase>;

  // SUPPLIER BILLS
  getAllSupplierBills: () => Promise<
    (LensSupplierBill & {
      paidAmount: number;
      balanceAmount: number;
    })[]
  >;

  getSupplierBillsBySupplier: (supplierId: string) => Promise<
    (LensSupplierBill & {
      paidAmount: number;
      balanceAmount: number;
    })[]
  >;

  getSupplierBillById: (id: string) => Promise<
    | (LensSupplierBill & {
        paidAmount: number;
        balanceAmount: number;
      })
    | null
  >;

  createSupplierBill: (data: {
    supplierId: string;
    invoiceNumber: string;
    billDate: string | Date;
    dueDate?: string | Date | null;
    purchaseIds: string[];
    taxAmount?: number;
    notes?: string | null;
  }) => Promise<LensSupplierBill>;

  updateSupplierBillStatus: (data: {
    id: string;
    status: "Draft" | "Received" | "Cancelled";
  }) => Promise<LensSupplierBill>;

  // SUPPLIER PAYMENTS
  getSupplierPaymentsByBill: (
    billId: string
  ) => Promise<LensSupplierPayment[]>;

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
  }) => Promise<LensSupplierPayment>;

  deleteSupplierPayment: (id: string) => Promise<LensSupplierPayment>;
};

reportsAPI: {
  exportPdf: (data: {
    html: string;
    fileName: string;
  }) => Promise<{
    canceled: boolean;
    filePath?: string;
  }>;
};


dataManagementAPI: {
  createBackup: () => Promise<{
    success: boolean;
    cancelled: boolean;
    filePath?: string;
    message: string;
  }>;

  restoreBackup: () => Promise<{
    success: boolean;
    cancelled: boolean;
    message: string;
    safetyBackupPath?: string;
  }>;

  checkIntegrity: () => Promise<{
    success: boolean;
    checkedAt: string;
    databaseAccessible: boolean;

    integrity?: {
      passed: boolean;
      messages: string[];
    };

    foreignKeys?: {
      passed: boolean;
      errorCount: number;
      errors: Array<Record<string, unknown>>;
    };

    tables?: {
      passed: boolean;
      total: number;
      customerTableFound: boolean;
    };

    message: string;
  }>;
};

}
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


type InvoiceSettingsInput = {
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

type OrderNumberSettingsInput = {
  prefix: string;
  numberDigits: number;
  startingNumber: number;
};

type OrderNumberSettings = OrderNumberSettingsInput & {
  id: string;
  createdAt?: Date;
  updatedAt?: Date;
};

type InvoiceSettings = InvoiceSettingsInput & {
  id: string;
  createdAt?: Date;
  updatedAt?: Date;
};


type ShopProfile = {
  id: string;
  shopName: string;
  address: string | null;
  mobile1: string | null;
  mobile2: string | null;
  whatsapp1: string | null;
  whatsapp2: string | null;
  email: string | null;
  gstin: string | null;
  logoPath: string | null;
  logoDataUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};}
