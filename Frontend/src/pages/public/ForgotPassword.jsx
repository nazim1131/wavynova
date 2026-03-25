import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import toast from "react-hot-toast";
import axiosClient from "../../api/axiosClient";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosClient.post("/auth/forgot-password", { email });
      setSuccess(true);
      toast.success("Recovery email sent.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send recovery email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="flex items-center gap-2 mb-10 justify-center">
          <div className="h-10 w-10 rounded-xl bg-[var(--color-accent)] flex items-center justify-center">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <span className="text-2xl font-semibold tracking-tight">WavyNova</span>
        </Link>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8">
          <h1 className="text-2xl font-bold mb-1">Reset Password</h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Enter your email and we'll send you a link to reset your password.
          </p>

          {success ? (
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-[var(--color-success)]/10 text-[var(--color-success)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm text-[var(--color-text-primary)] mb-6">
                Check your inbox for the reset link!
              </p>
              <Link to="/login">
                <Button className="w-full">Back to Login</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button type="submit" className="w-full" loading={loading}>
                Send Reset Link
              </Button>
            </form>
          )}

          {!success && (
            <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
              Remember your password?{" "}
              <Link to="/login" className="text-[var(--color-accent)] hover:underline font-medium">
                Sign in
              </Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
