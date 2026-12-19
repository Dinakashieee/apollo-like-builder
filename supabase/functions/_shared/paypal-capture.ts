// Decides whether a PayPal capture response may be fulfilled: the payment must be
// completed, belong to the caller, and be for the exact price of the plan.
type Plan = { amount: string; currency: string; isAddon?: boolean };
type Custom = { userId?: string; quantity?: number };

export function paypalQuantity(plan: Plan, custom: Custom): number {
  return plan.isAddon ? Math.max(1, Math.min(99, Number(custom.quantity ?? 1) || 1)) : 1;
}

export function captureProblem(data: any, plan: Plan, custom: Custom, userId: string): string | null {
  if (!custom.userId || custom.userId !== userId) return 'order_owner_mismatch';
  const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
  if (data?.status !== 'COMPLETED' || capture?.status !== 'COMPLETED') return 'payment_not_completed';
  const expected = (parseFloat(plan.amount) * paypalQuantity(plan, custom)).toFixed(2);
  const paid = Number(capture?.amount?.value);
  if (capture?.amount?.currency_code !== plan.currency || !Number.isFinite(paid) || paid.toFixed(2) !== expected) return 'amount_mismatch';
  return null;
}
