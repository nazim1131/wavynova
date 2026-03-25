import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../common/Button";
import Input from "../common/Input";
import toast from "react-hot-toast";
import { contactAPI } from "../../api/contact.api";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactAPI.submitForm(form);
      toast.success("Message sent successfully.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative mx-auto max-w-7xl px-6 py-28"
    >
      <div className="max-w-2xl mx-auto text-center mb-16">
        <motion.h2 variants={fadeUp} custom={0} className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
          Contact Support
        </motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-lg text-[var(--color-text-secondary)]">
          Need help with your account or have a question? Let us know.
        </motion.p>
      </div>

      <motion.div variants={fadeUp} custom={2} className="max-w-xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 shadow-xl space-y-5"
        >
          <Input
            label="Name"
            name="name"
            placeholder="Jane Doe"
            value={form.name}
            onChange={handleChange}
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[var(--color-text-secondary)]">
              Message
            </label>
            <textarea
              name="message"
              placeholder="How can we help?"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)] transition-colors resize-none"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" loading={loading}>
            Send Message
          </Button>
        </form>
      </motion.div>
    </motion.section>
  );
}
