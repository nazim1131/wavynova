import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CheckoutForm from "../../components/checkout/CheckoutForm";
import OrderSummary from "../../components/checkout/OrderSummary";
import PaymentMethod from "../../components/checkout/PaymentMethod";
import Button from "../../components/common/Button";
import { checkoutAPI } from "../../api/checkout.api";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Checkout() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Extract selected card design string query parameter, default to midnight
  const params = new URLSearchParams(location.search);
  const selectedDesign = params.get("design") || "midnight";
  const planType = params.get("plan") || "card_only";

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        ...form,
        paymentMethod,
        design: selectedDesign,
        planType
      };

      // 1. Create Razorpay Checkout order on WavyNova backend
      const response = await checkoutAPI.createOrder(orderData);
      const { orderId, amount, currency, keyId } = response.data;

      // 2. Load Razorpay script dynamically
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        // 3. Open Razorpay checkout
        const options = {
          key: keyId,
          amount: amount,
          currency: currency,
          name: "WavyNova",
          description: "NFC Secure Business Card",
          order_id: orderId,
          handler: function (response) {
            // 4. Verify payment logic goes here implicitly upon success via backend webhooks,
            // or pass response details to a verify endpoint if needed.
            navigate('/dashboard/cards?success=true');
          },
          prefill: {
            name: form.name,
            email: form.email,
            contact: form.phone
          },
          theme: {
            color: "#6d5ff5"
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response) {
          console.error("Payment failed", response.error);
        });
        rzp.open();
        setLoading(false);
      };

    } catch (err) {
      console.error("Checkout failed", err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-24 pb-16 selection:bg-[var(--color-accent-muted)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Title */}
        <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible" className="mb-10">
          <button 
            onClick={() => navigate(-1)}
            className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors mb-4 flex items-center gap-2"
          >
            &larr; Back
          </button>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
             Secure Checkout <span className="text-xl">🔒</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-2">
            Complete your order by providing your shipping and payment details securely.
          </p>
        </motion.div>

        {/* ── Two Column Layout ──────────────────────── */}
        <form onSubmit={handleCheckout} className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (Forms) */}
          <motion.div variants={fadeUp} custom={1} initial="hidden" animate="visible" className="lg:col-span-7 space-y-6">
            <CheckoutForm form={form} onChange={setForm} />
            <PaymentMethod selectedMethod={paymentMethod} onPaymentSelect={setPaymentMethod} />
          </motion.div>

          {/* Right Column (Summary & Submit) */}
          <motion.div variants={fadeUp} custom={2} initial="hidden" animate="visible" className="lg:col-span-5 sticky top-24">
            <OrderSummary selectedDesign={selectedDesign} quantity={1} price={29.00} />
            
            <div className="mt-6 space-y-4">
              <Button 
                type="submit" 
                loading={loading} 
                className="w-full h-14 text-lg font-bold shadow-[0_0_20px_rgba(109,95,245,0.3)] hover:shadow-[0_0_30px_rgba(109,95,245,0.5)] transition-shadow"
              >
                {paymentMethod === "razorpay" ? "Pay with Razorpay" : "Confirm Order"}
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-[var(--color-text-muted)]">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Secure 256-bit SSL encrypted connection
              </div>
            </div>
          </motion.div>

        </form>
      </div>
    </div>
  );
}
