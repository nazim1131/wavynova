import { useState, useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { profileAPI } from "../../api/profile.api";
import ProfileCard from "../../components/profile/ProfileCard";
import SocialLinks from "../../components/profile/SocialLinks";
import LeadCaptureForm from "../../components/profile/LeadCaptureForm";
import Loader from "../../components/common/Loader";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function PublicProfile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [userPlan, setUserPlan] = useState("starter");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await profileAPI.getProfileByUsername(username);
        // Map the payload matching `{ profile: {...}, plan: "..." }`
        const payload = res.data?.data || res.data;
        if (payload.profile) {
          setProfile(payload.profile);
          setUserPlan(payload.plan || "starter");
        } else {
          // Fallback if older API wrapper caches it directly
          setProfile(payload);
        }
      } catch (err) {
        if (err.response?.status === 403 && err.response?.data?.message === "Subscription expired") {
          setError("Subscription expired");
        } else {
          setError(err.response?.status === 404 ? "Profile not found" : "Error loading profile");
        }
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchProfile();
    }
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (error || !profile) {
    if (error === "Subscription expired") {
      return (
        <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center text-center px-4">
          <div className="text-6xl mb-6">⏳</div>
          <h1 className="text-2xl font-bold text-white mb-2">Subscription Expired</h1>
          <p className="text-[var(--color-text-muted)] max-w-sm mb-8">
            Your WavyNova subscription has expired.
            Please renew your plan to reactivate your digital card.
          </p>
          <button
            onClick={() => window.location.href = "/dashboard/subscription"}
            className="text-white bg-[var(--color-accent)] hover:brightness-110 active:scale-[0.97] transition-all text-sm font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-[var(--color-accent)]/20"
          >
            Renew Subscription
          </button>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-6">🔍</div>
        <h1 className="text-2xl font-bold text-white mb-2">Profile Not Found</h1>
        <p className="text-[var(--color-text-muted)] max-w-sm mb-8">
          The WavyNova profile you are looking for does not exist or has been removed.
        </p>
        <button
          onClick={() => window.location.href = "/"}
          className="text-[var(--color-accent)] hover:text-white transition-colors text-sm font-medium"
        >
          &larr; Return to WavyNova
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] selection:bg-[var(--color-accent-muted)]">
      {/* ── Background decoration ──────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none fixed">
        <div className="absolute top-[-20%] left-[-10%] h-[70vw] w-[70vw] rounded-full bg-[var(--color-accent)] opacity-[0.05] blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[50vw] w-[50vw] rounded-full bg-purple-600 opacity-[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-12 sm:py-20 flex flex-col items-center gap-8">
        
        {/* ── Main Profile Card ────────────────────────── */}
        <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible" className="w-full">
          <ProfileCard profile={profile} />
        </motion.div>

        {/* ── Social & Professional Links ──────────────── */}
        <motion.div variants={fadeUp} custom={1} initial="hidden" animate="visible" className="w-full">
          <SocialLinks profile={profile} />
        </motion.div>

        {/* ── Lead Capture Form (Save Contact) ─────────── */}
        <motion.div variants={fadeUp} custom={2} initial="hidden" animate="visible" className="w-full">
          {userPlan === "professional" || userPlan === "enterprise" ? (
            <LeadCaptureForm profileOwnerId={profile._id} />
          ) : (
            <div className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent)] opacity-5 rounded-bl-full pointer-events-none" />
              <div className="mb-4">
                <span className="text-3xl inline-block mb-2">🤝</span>
                <h3 className="text-xl font-bold text-white mb-2">Connect with me</h3>
                <p className="text-sm text-[var(--color-text-muted)] max-w-sm mx-auto">
                  Lead capture is available on Professional and Enterprise plans. Upgrade your plan to start capturing leads instantly.
                </p>
              </div>
              <button
                onClick={() => window.location.href = "/dashboard/billing"}
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[var(--color-accent)] rounded-xl shadow-lg shadow-[var(--color-accent)]/20 hover:shadow-[var(--color-accent)]/40 hover:-translate-y-0.5 transition-all mt-2"
              >
                Go to Pricing
              </button>
            </div>
          )}
        </motion.div>

        {/* ── Footer Branding ──────────────────────────── */}
        <motion.div variants={fadeUp} custom={3} initial="hidden" animate="visible" className="pt-8 pb-4 text-center w-full">
          <p className="text-xs font-medium text-[var(--color-text-secondary)]">Powered by</p>
          <a
            href="/"
            className="inline-block mt-1 text-sm font-bold tracking-tight text-white hover:text-[var(--color-accent)] transition-colors"
          >
            WavyNova
          </a>
        </motion.div>
      </div>
    </div>
  );
}
