import Card from "../common/Card";
import Input from "../common/Input";

export default function CheckoutForm({ form, onChange }) {
  const handleChange = (e) => {
    // Only pass back name/value to parent state handler if needed
    onChange({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Card className="p-6 sm:p-8 border-[var(--color-border)]">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Shipping Details</h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          Where should we send your physical NFC card?
        </p>
      </div>

      <div className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <Input
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            required
          />
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="(555) 123-4567"
            required
          />
        </div>

        <Input
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="jane@example.com"
          required
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text-secondary)]">
            Delivery Address
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="123 Technology Drive&#10;San Francisco, CA 94105"
            rows={3}
            required
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] resize-none transition-shadow"
          />
        </div>
      </div>
    </Card>
  );
}
