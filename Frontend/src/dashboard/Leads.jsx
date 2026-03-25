import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../components/common/Button";
import LeadsTable from "../components/dashboard/LeadsTable";
import { leadsAPI } from "../api/leads.api";
import toast from "react-hot-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await leadsAPI.getAll();
        const payload = res.data; // Axios wrapper: { success, data: [...], pagination }
        const leadsArray = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
        setLeads(leadsArray);
      } catch (err) {
        setError("Failed to load leads from the server. Please try again later.");
        toast.error("Failed to load leads from the server.");
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  const handleExportCSV = () => {
    if (!leads.length) {
      toast.error("No leads available to export.");
      return;
    }
    const headers = ["Name", "Email", "Phone", "Company", "Date Captured"];
    const rows = (leads || []).map(lead => [
      lead?.visitorName || lead?.name || "",
      lead?.visitorEmail || lead?.email || "",
      lead?.visitorPhone || lead?.phone || "",
      lead?.company || "",
      lead?.createdAt ? new Date(lead.createdAt).toLocaleDateString() : ""
    ]);
    const csvContent = [
      headers.join(","),
      ...rows.map(e => e.map(field => `"${field}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `wavynova_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Leads Manager</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-2">
            Review and export the connections you've captured through your NFC card.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="gap-2 text-[var(--color-text-secondary)]">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filter
          </Button>
          <Button variant="primary" className="gap-2" onClick={handleExportCSV}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export CSV
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/20 text-[var(--color-danger)] text-sm">
          {error}
        </div>
      )}

      <div className={`${loading ? 'opacity-50 blur-sm pointer-events-none' : ''} transition-all duration-300`}>
         <LeadsTable leads={leads} loading={loading} />
      </div>
    </motion.div>
  );
}
