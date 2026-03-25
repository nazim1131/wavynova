import { formatDate } from "../../utils/formatters";

export default function LeadRow({ lead, index }) {
  return (
    <tr className="hover:bg-[var(--color-bg-elevated)]/40 transition-colors border-b border-[var(--color-border)] last:border-0 group">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-primary)] font-medium">
        {lead.name || "Unknown"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">
        {lead.email || "-"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">
        {lead.phone || "-"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">
        {lead.company || "-"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">
        {formatDate(lead.createdAt)}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-all px-2 py-1 text-sm font-medium">
          View Detail
        </button>
      </td>
    </tr>
  );
}
