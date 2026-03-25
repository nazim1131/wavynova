import { format } from "date-fns";
import Card from "../common/Card";

export function LeadRow({ lead }) {
  const displayName = lead?.visitorName || lead?.name || "Unknown";
  const displayEmail = lead?.visitorEmail || lead?.email || "—";
  const displayPhone = lead?.visitorPhone || lead?.phone || "—";

  return (
    <tr className="hover:bg-[var(--color-bg-elevated)]/40 transition-colors border-b border-[var(--color-border)] last:border-0 group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-[var(--color-accent-muted)] text-[var(--color-accent)] flex items-center justify-center font-bold text-sm">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-[var(--color-text-primary)]">{displayName}</span>
            <span className="text-xs text-[var(--color-text-muted)] mt-0.5">{lead?.company || "No Company"}</span>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">
        {displayEmail}
      </td>
      <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">
        {displayPhone}
      </td>
      <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">
        {lead.createdAt ? format(new Date(lead.createdAt), "MMM d, yyyy") : "—"}
      </td>
      <td className="px-6 py-4 text-right">
        <button className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-all px-2 py-1 text-sm font-medium">
          View Detail
        </button>
      </td>
    </tr>
  );
}

export default function LeadsTable({ leads = [], loading = false }) {
  if (loading) {
    return (
      <Card className="flex items-center justify-center h-64 text-[var(--color-text-muted)] text-sm">
        <svg className="animate-spin h-6 w-6 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg>
      </Card>
    );
  }

  if (leads.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center h-64 border-dashed">
        <div className="h-12 w-12 rounded-full bg-[var(--color-bg-elevated)] flex items-center justify-center mb-4 text-2xl">📇</div>
        <h3 className="text-lg font-medium text-white mb-1">No leads yet</h3>
        <p className="text-sm text-[var(--color-text-muted)] text-center max-w-sm">
          Share your NFC card or profile link to start capturing leads instantly.
        </p>
      </Card>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden w-full">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left whitespace-nowrap">
          <thead>
            <tr className="bg-[var(--color-bg-elevated)] text-xs uppercase tracking-wider text-[var(--color-text-muted)] font-semibold border-b border-[var(--color-border)]">
              <th className="px-6 py-4 w-[35%]">Contact</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Captured</th>
              <th className="px-6 py-4 w-10 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow key={lead._id || Math.random().toString(36)} lead={lead} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
