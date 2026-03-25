import { useState } from "react";
import { motion } from "framer-motion";
import Input from "../common/Input";
import Button from "../common/Button";
import { validateSignupForm } from "../../utils/validators";
import { useAuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { signup } = useAuthContext ? useAuthContext() : { signup: async () => ({}) };
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateSignupForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await signup(form);
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed. Username or email might be taken.");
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
          label="Full Name"
          name="name"
          placeholder="Jane Doe"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-[var(--color-danger)] text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <Input
          label="Username"
          name="username"
          placeholder="janedoe"
          value={form.username}
          onChange={handleChange}
        />
        {errors.username && <p className="text-[var(--color-danger)] text-xs mt-1">{errors.username}</p>}
      </div>

      <div>
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="jane@example.com"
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
      </div>

      <Button type="submit" className="w-full mt-2" loading={loading} size="lg">
        Create Account
      </Button>
    </motion.form>
  );
}
