import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import Card from "../components/common/Card";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Navbar />

      <div className="pt-28 pb-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8"
        >
          {/* Order form */}
          <div className="md:col-span-3 space-y-6">
            <h1 className="text-3xl font-bold">Checkout</h1>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First name"
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                />
                <div className="grid sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    type="text"
                    placeholder="ZIP"
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
                  />
                </div>
              </form>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
              <div className="text-center py-8 text-sm text-[var(--color-text-muted)]">
                Payment integration will be connected here
              </div>
            </Card>
          </div>

          {/* Order summary */}
          <div className="md:col-span-2">
            <Card className="sticky top-28">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">NFC Card × 1</span>
                  <span>$19.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Shipping</span>
                  <span>$4.99</span>
                </div>
                <div className="border-t border-[var(--color-border)] pt-3 flex justify-between text-sm font-semibold">
                  <span>Total</span>
                  <span>$24.98</span>
                </div>
              </div>

              <Button className="w-full">Place Order</Button>

              <p className="text-xs text-[var(--color-text-muted)] text-center mt-4">
                Secure checkout powered by Stripe
              </p>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
