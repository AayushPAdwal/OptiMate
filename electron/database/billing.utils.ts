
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
  orders: Array<{
    subtotal: number;
    discount: number;
    totalAmount: number;
  }>,
  additionalDiscount: number,
  gstRate: number = 0
) {
  validateMoney(additionalDiscount, "Additional discount");
  validateMoney(gstRate, "GST rate");

  if (gstRate > 100) {
    throw new Error("GST rate cannot exceed 100%.");
  }

  for (const order of orders) {
    validateMoney(order.subtotal, "Order subtotal");
    validateMoney(order.discount, "Order discount");
    validateMoney(order.totalAmount, "Order total");

    if (order.discount > order.subtotal) {
      throw new Error("Order discount cannot exceed order subtotal.");
    }
  }

  const subtotal = roundMoney(
    orders.reduce((sum, order) => sum + order.subtotal, 0)
  );

  const orderDiscount = roundMoney(
    orders.reduce((sum, order) => sum + order.discount, 0)
  );

  const discountedSubtotal = roundMoney(
    subtotal - orderDiscount
  );

  if (additionalDiscount > discountedSubtotal) {
    throw new Error(
      "Additional discount cannot exceed the amount after order discounts."
    );
  }

  const taxableAmount = roundMoney(
    discountedSubtotal - additionalDiscount
  );

  const gstAmount = roundMoney(
    taxableAmount * (gstRate / 100)
  );

  const totalAmount = roundMoney(
    taxableAmount + gstAmount
  );

  return {
    subtotal,
    orderDiscount,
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
