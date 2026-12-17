export type CreateBillPayload = {
  id: string;
  customerId: string;
  orderIds: string[];
  additionalDiscount?: number;
  notes?: string | null;
};

export type AddPaymentPayload = {
  id: string;
  billId: string;
  orderId?: string | null;
  amount: number;
  paymentMethod: string;
  paymentDate?: string | Date | null;
  transactionReference?: string | null;
  notes?: string | null;
};