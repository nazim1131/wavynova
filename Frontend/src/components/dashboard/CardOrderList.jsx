import { format } from "date-fns";
import Card from "../common/Card";

export default function CardOrderList({ orders = [] }) {
  if (orders.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center py-12 border-dashed">
        <div className="h-12 w-12 rounded-full bg-[var(--color-bg-elevated)] flex items-center justify-center mb-4 text-2xl">📦</div>
        <h3 className="text-lg font-medium text-white mb-1">No orders yet</h3>
        <p className="text-sm text-[var(--color-text-muted)]">
          Your active card orders will appear here.
        </p>
      </Card>
    );
  }

  const STATUS_COLORS = {
    pending: "bg-yellow-500/10 text-yellow-500",
    processing: "bg-blue-500/10 text-blue-500",
    shipped: "bg-purple-500/10 text-purple-400",
    delivered: "bg-[var(--color-success)]/10 text-[var(--color-success)]",
  };

  return (
    <div className="space-y-4">
      {(orders || []).map((order) => (
        <Card key={order?._id || Math.random()} hover className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`h-12 w-16 rounded shadow-sm border ${
              order?.designId === "midnight" ? "bg-zinc-900 border-zinc-700" :
              order?.designId === "frost" ? "bg-zinc-100 border-zinc-300" :
              "bg-[var(--color-accent)] border-indigo-400"
            }`} />
            
            <div>
              <p className="font-semibold text-white">
                {order?.designId ? (order.designId.charAt(0).toUpperCase() + order.designId.slice(1)) : "Custom"} Card
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                Ordered on {format(new Date(order?.createdAt || Date.now()), "MMM d, yyyy")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-[var(--color-text-secondary)]">{order?.fullName || "—"}</p>
              <p className="text-xs text-[var(--color-text-muted)] cutoff-text max-w-[150px] truncate">
                {order?.shippingAddress || "—"}
              </p>
            </div>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full capitalize w-24 text-center ${STATUS_COLORS[order?.status || "pending"]}`}>
              {order?.status || "Pending"}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
