import { useState } from "react";
import Card from "../common/Card";
import Button from "../common/Button";
import Input from "../common/Input";

const DESIGNS = [
  { id: "midnight", name: "Classic Midnight", color: "bg-zinc-900", border: "border-zinc-700" },
  { id: "frost", name: "Frost White", color: "bg-zinc-100", border: "border-zinc-300" },
  { id: "accent", name: "Pro Accent", color: "bg-[var(--color-accent)]", border: "border-indigo-400" },
];

export default function CardOrderForm({ onSubmit, loading }) {
  const [selectedDesign, setSelectedDesign] = useState(DESIGNS[0].id);
  const [form, setForm] = useState({ fullName: "", shippingAddress: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ designId: selectedDesign, ...form });
  };

  return (
    <Card className="max-w-xl w-full">
      <h3 className="text-xl font-semibold mb-6">Order New Card</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Design Selection */}
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-3">
            Select Design
          </label>
          <div className="grid grid-cols-3 gap-3">
            {DESIGNS.map((design) => (
              <div
                key={design.id}
                onClick={() => setSelectedDesign(design.id)}
                className={`relative cursor-pointer aspect-[1.6/1] rounded-xl border-2 flex items-center justify-center transition-all ${
                  selectedDesign === design.id
                    ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/20"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                } ${design.color} shadow-md`}
              >
                {/* Mock Card Details */}
                <div className={`absolute bottom-3 left-3 h-1 w-8 rounded-full ${design.border}`} />
                <div className={`absolute bottom-3 right-3 h-1 w-4 rounded-full ${design.border}`} />
                
                {selectedDesign === design.id && (
                  <div className="absolute top-2 right-2 h-4 w-4 bg-[var(--color-accent)] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm mt-2 text-center text-[var(--color-text-muted)]">
            {DESIGNS.find(d => d.id === selectedDesign)?.name}
          </p>
        </div>

        {/* Shipping Form */}
        <div className="space-y-4 pt-4 border-t border-[var(--color-border)]">
          <Input
            label="Name on Card"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Jane Doe"
            required
          />
          
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[var(--color-text-secondary)]">
              Shipping Address
            </label>
            <textarea
              name="shippingAddress"
              value={form.shippingAddress}
              onChange={handleChange}
              placeholder="123 Main St, Appt 4B&#10;San Francisco, CA 94105"
              rows={3}
              required
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)] resize-none"
            />
          </div>
        </div>

        <Button type="submit" loading={loading} className="w-full">
          Place Order
        </Button>
      </form>
    </Card>
  );
}
