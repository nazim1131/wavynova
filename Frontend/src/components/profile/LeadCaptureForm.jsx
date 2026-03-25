import { useState } from "react";
import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";
import { leadsAPI } from "../../api/leads.api";

export default function LeadCaptureForm({ profileOwnerId }) {
  const [form, setForm] = useState({ visitorName: "", visitorEmail: "", visitorPhone: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Safety check defined by user
    if (!profileOwnerId) {
      alert("Profile not loaded yet");
      setLoading(false);
      return;
    }

    try {
      // Send lead to backend API passing captured fields + the owner ID as profileId
      const payload = {
        visitorName: form.visitorName,
        visitorEmail: form.visitorEmail,
        visitorPhone: form.visitorPhone,
        profileId: profileOwnerId
      };
      
      await leadsAPI.create(payload);
      setSuccess(true);
      setForm({ visitorName: "", visitorEmail: "", visitorPhone: "" });
    } catch (err) {
      console.error("Failed to capture lead:", err);
      // In a real app we would use Axios interceptor errors, but for safety:
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card className="text-center py-12 px-6 border-[var(--color-success)] bg-[var(--color-success)]/5">
        <div className="mx-auto h-16 w-16 bg-[var(--color-success)]/20 text-[var(--color-success)] rounded-full flex items-center justify-center text-3xl mb-4">
          ✓
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Details Shared!</h3>
        <p className="text-[var(--color-text-secondary)] text-sm max-w-sm mx-auto">
          Your contact information has been successfully shared. They will be in touch soon.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8 relative overflow-hidden">
      {/* Subtle graphic element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent)] opacity-5 rounded-bl-full pointer-events-none" />

      <div className="mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>🤝</span> Connect with me
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Leave your details below to share your information instantly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          name="visitorName"
          value={form.visitorName}
          onChange={handleChange}
          placeholder="Jane Doe"
          required
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Email Address"
            type="email"
            name="visitorEmail"
            value={form.visitorEmail}
            onChange={handleChange}
            placeholder="jane@example.com"
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            name="visitorPhone"
            value={form.visitorPhone}
            onChange={handleChange}
            placeholder="(555) 123-4567"
          />
        </div>

        {error && (
          <div className="text-xs text-[var(--color-danger)] font-medium bg-[var(--color-danger)]/10 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        <Button type="submit" loading={loading} disabled={!profileOwnerId} className="w-full h-11 text-base mt-2 shadow-lg shadow-[var(--color-accent)]/20 hover:shadow-[var(--color-accent)]/40 transition-shadow">
          Share My Details
        </Button>
      </form>
    </Card>
  );
}
