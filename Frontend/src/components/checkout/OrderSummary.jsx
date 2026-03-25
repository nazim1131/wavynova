import Card from "../common/Card";

export default function OrderSummary({ selectedDesign = "midnight", quantity = 1, price = 29.00 }) {
  const subtotal = quantity * price;
  const shipping = 5.00;
  const total = subtotal + shipping;

  const designName = {
    midnight: "Classic Midnight",
    frost: "Frost White",
    accent: "Pro Accent"
  }[selectedDesign] || "Classic Midnight";

  const designColor = {
    midnight: "bg-zinc-900 border-zinc-700",
    frost: "bg-zinc-100 border-zinc-300",
    accent: "bg-[var(--color-accent)] border-indigo-400"
  }[selectedDesign] || "bg-zinc-900 border-zinc-700";

  return (
    <Card className="p-6 sm:p-8 bg-[var(--color-bg-elevated)] border-[var(--color-border)]">
      <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

      {/* Item Block */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className={`h-16 w-24 rounded-lg shadow-sm border ${designColor} flex items-center justify-center overflow-hidden relative`}>
             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">WavyNova NFC Card</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-1 tracking-wide uppercase">
              {designName}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              Qty: {quantity}
            </p>
          </div>
        </div>
        <p className="text-sm font-medium text-white">${subtotal.toFixed(2)}</p>
      </div>

      {/* Totals Breakdown */}
      <div className="space-y-3 pt-4 border-t border-[var(--color-border)]">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-text-secondary)]">Subtotal</span>
          <span className="text-white">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-text-secondary)]">Shipping</span>
          <span className="text-white">${shipping.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-between items-end pt-4 mt-4 border-t border-[var(--color-border)]">
        <div>
          <span className="block text-base font-semibold text-white tracking-tight">Total</span>
          <span className="text-xs text-[var(--color-text-muted)] mt-0.5">Including all taxes</span>
        </div>
        <span className="text-2xl font-bold text-white tracking-tight">${total.toFixed(2)}</span>
      </div>
    </Card>
  );
}
