
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function validateMoney(value: number, field: string) {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(
      `${field} must be a valid non-negative amount.`
    );
  }
}

export function calculateBillTotals(
  orderTotals: number[],
  additionalDiscount: number
) {
  validateMoney(additionalDiscount, "Additional discount");

  const subtotal = roundMoney(
    orderTotals.reduce((sum, amount) => sum + amount, 0)
  );

  if (additionalDiscount > subtotal) {
    throw new Error(
      "Additional discount cannot exceed the bill subtotal."
    );
  }

  const gstRate = 0;
  const gstAmount = 0;

  const totalAmount = roundMoney(
    subtotal - additionalDiscount + gstAmount
  );

  return {
    subtotal,
    orderDiscount: 0,
    additionalDiscount: roundMoney(additionalDiscount),
    gstRate,
    gstAmount,
    totalAmount,
  };
}

export function getPaymentSummary(
  totalAmount: number,
  paidAmount: number
) {
  const paid = roundMoney(paidAmount);
  const balance = roundMoney(
    Math.max(0, totalAmount - paid)
  );

  let paymentStatus = "Unpaid";

  if (paid >= totalAmount && totalAmount > 0) {
    paymentStatus = "Paid";
  } else if (paid > 0) {
    paymentStatus = "Partially Paid";
  }

  return {
    paidAmount: paid,
    balanceAmount: balance,
    paymentStatus,
  };
}
