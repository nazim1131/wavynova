import Card from "../common/Card";

export default function PaymentMethod({ onPaymentSelect, selectedMethod = "razorpay" }) {
  return (
    <Card className="p-6 sm:p-8 border-[var(--color-border)] mt-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Payment Method</h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          All transactions are secure and encrypted.
        </p>
      </div>

      <div className="space-y-3 relative">
        {/* Razorpay Option */}
        <label
          className={`relative flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all focus:outline-none ${
            selectedMethod === "razorpay"
              ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5 ring-1 ring-[var(--color-accent)]"
              : "border-[var(--color-border)] bg-[var(--color-bg-elevated)] hover:border-[var(--color-border-hover)]"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                selectedMethod === "razorpay"
                  ? "border-[var(--color-accent)]"
                  : "border-gray-500"
              }`}
            >
              {selectedMethod === "razorpay" && (
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
              )}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white">Razorpay</span>
              <span className="text-xs text-[var(--color-text-muted)] mt-0.5">Pay via UPI, Cards, NetBanking</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Razorpay visual hint shapes */}
            <div className="w-8 h-5 rounded bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-[8px] font-bold text-blue-400">R</div>
            <div className="w-8 h-5 rounded bg-zinc-800 border border-[var(--color-border)] grid place-content-center">
              <svg className="w-4 h-4 text-zinc-400" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
            </div>
          </div>

          <input
            type="radio"
            name="payment_method"
            value="razorpay"
            className="sr-only"
            checked={selectedMethod === "razorpay"}
            onChange={() => onPaymentSelect("razorpay")}
          />
        </label>
      </div>
    </Card>
  );
}
