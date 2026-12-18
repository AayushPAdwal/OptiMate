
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
  sphLeft?: number | null;
  cylLeft?: number | null;
  axisLeft?: number | null;
  addLeft?: number | null;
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
  sphLeft: number | null;
  cylLeft: number | null;
  axisLeft: number | null;
  addLeft: number | null;
  pdDistance: number | null;
  pdNear: number | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

type OrderItemInput = {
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

  sphLeft?: number | null;
  cylLeft?: number | null;
  axisLeft?: number | null;
  addLeft?: number | null;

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

type Frame = {
  id: string;
  brand: string;
  model: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  variants?: FrameVariant[];
};

type FrameVariant = {
  id: string;
  frameId: string;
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

type FrameStockMovement = {
  id: string;
  frameVariantId: string;
  movementType: string;
  quantity: number;
  note: string | null;
  referenceId: string | null;
  createdAt: Date;
};

type CreateFrameInput = {
  id: string;
  brand: string;
  model: string;
};

type UpdateFrameInput = {
  id: string;
  brand?: string;
  model?: string;
  isActive?: boolean;
};

type CreateFrameVariantInput = {
  id: string;
  frameId: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  reorderLevel?: number;
};

type UpdateFrameVariantInput = {
  id: string;
  color?: string;
  size?: string;
  purchasePrice?: number;
  sellingPrice?: number;
  reorderLevel?: number;
  isActive?: boolean;
};

type FrameStockInput = {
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

declare global {
  interface Window {
    customerAPI: {
      getAll: () => Promise<Customer[]>;
      create: (data: CustomerInput) => Promise<unknown>;
      update: (data: CustomerInput) => Promise<unknown>;
      delete: (id: string) => Promise<unknown>;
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
      getAll: () => Promise<Frame[]>;
      getById: (id: string) => Promise<Frame | null>;
      create: (data: CreateFrameInput) => Promise<Frame>;
      update: (data: UpdateFrameInput) => Promise<Frame>;
      createVariant: (data: CreateFrameVariantInput) => Promise<FrameVariant>;
      updateVariant: (data: UpdateFrameVariantInput) => Promise<FrameVariant>;
      addOpeningStock: (data: FrameStockInput) => Promise<FrameVariant>;
      adjustStock: (data: FrameStockInput) => Promise<FrameVariant>;
      getStockHistory: (frameVariantId: string) => Promise<FrameStockMovement[]>;
    };


    billingAPI: {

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

print: (html: string) => Promise<{ success: boolean }>;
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

historyAPI: {
  getByCustomer: (
    customerId: string
  ) => Promise<CustomerHistoryItem[]>;
};
dashboardAPI: {
  getData: () => Promise<{
    summary: {
  todaySales: number;
  totalCustomers: number;
  todayExaminations: number;
  pendingOrders: number;
  totalOrders: number;
  pendingBillBalance: number;
  pendingBillsCount: number;
};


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

  }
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
};