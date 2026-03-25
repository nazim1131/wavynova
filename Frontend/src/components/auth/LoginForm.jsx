import { useState } from "react";
import { motion } from "framer-motion";
import Input from "../common/Input";
import Button from "../common/Button";
import { validateLoginForm } from "../../utils/validators";
import { useAuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuthContext ? useAuthContext() : { login: async () => ({}) }; // Fallback if context is used elsewhere
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
      onSubmit={handleSubmit}
    >
      <div>
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="text-[var(--color-danger)] text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p className="text-[var(--color-danger)] text-xs mt-1">{errors.password}</p>}
        <div className="flex justify-end mt-2">
          <a href="/forgot-password" className="text-xs text-[var(--color-accent)] hover:underline">
            Forgot password?
          </a>
        </div>
      </div>

      <Button type="submit" className="w-full" loading={loading} size="lg">
        Sign In
      </Button>
    </motion.form>
  );
}
