import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "./DashboardLayout";
import Loader from "../components/common/Loader";

/* ── Public pages (Eager load critical UX) ───────────── */
import Landing from "../pages/public/Landing";
import Pricing from "../pages/public/Pricing";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";

/* ── Code Split pages (Lazy load) ────────────────────── */
const ForgotPassword = lazy(() => import("../pages/public/ForgotPassword"));
const ResetPassword = lazy(() => import("../pages/public/ResetPassword"));
const PublicProfile = lazy(() => import("../pages/public/PublicProfile"));
const ContactPage = lazy(() => import("../pages/public/ContactPage"));
const AboutPage = lazy(() => import("../pages/public/AboutPage"));
const DashboardHome = lazy(() => import("../dashboard/DashboardHome"));
const Leads = lazy(() => import("../dashboard/Leads"));
const Subscription = lazy(() => import("../dashboard/Subscription"));
const Cards = lazy(() => import("../dashboard/Cards"));
const ProfileSettings = lazy(() => import("../dashboard/ProfileSettings"));
const Checkout = lazy(() => import("../checkout/Checkout"));

// Fallback Loader for Suspense
const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-[var(--color-bg)]">
    <Loader size="lg" />
  </div>
);

export default function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/p/:username" element={<PublicProfile />} />

        {/* Protected — Dashboard */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/dashboard/leads" element={<Leads />} />
            <Route path="/dashboard/subscription" element={<Subscription />} />
            <Route path="/dashboard/cards" element={<Cards />} />
            <Route path="/dashboard/profile" element={<ProfileSettings />} />
          </Route>
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
