/** Reserve 40 seconds of the 120-second worker/lease for queue bookkeeping. */
export const DELIVERY_BUDGET_MS = 80000;
export function deliveryBudget(milliseconds = DELIVERY_BUDGET_MS, now = Date.now) {
  const deadline = now() + milliseconds;
  return {
    signal(limit: number) {
      const remaining = deadline - now();
      if (remaining <= 0) throw new Error('delivery_deadline_exceeded');
      return AbortSignal.timeout(Math.max(1, Math.floor(Math.min(limit, remaining))));
    },
    check() { if (now() >= deadline) throw new Error('delivery_deadline_exceeded'); },
  };
}
