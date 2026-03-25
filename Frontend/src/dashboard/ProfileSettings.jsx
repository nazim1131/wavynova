import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import axiosClient from "../api/axiosClient";

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ProfileSettings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [initialFetchDone, setInitialFetchDone] = useState(false);
  
  // QR Code state
  const [profile, setProfile] = useState({});
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  
  // Files
  const [existingAvatarUrl, setExistingAvatarUrl] = useState("");
  const [existingResumeUrl, setExistingResumeUrl] = useState("");
  const [profilePictureFile, setProfilePictureFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const fileInputRef = useRef(null);
  const resumeInputRef = useRef(null);

  const [form, setForm] = useState({
    accountType: "individual",
    name: "",
    email: "",
    phone: "",
    bio: "",
    city: "",
    
    companyName: "",
    companyEmail: "",
    companyPhone: "",
    officeAddress: "",
    companyDescription: "",
    
    personalLinkedIn: "",
    companyLinkedIn: "",
    personalInstagram: "",
    companyInstagram: "",
    personalTwitter: "",
    companyTwitter: "",
    personalFacebook: "",
    companyFacebook: "",
    github: "",
    leetcode: "",
    behance: "",
    dribbble: "",
    portfolioWebsite: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axiosClient.get("/profile");
        if (data?.data) {
          const p = data.data;
          setForm({
            accountType: p.accountType || "individual",
            name: p.name || "",
            email: p.email || "",
            phone: p.phone || "",
            bio: p.bio || "",
            city: p.city || "",
            
            companyName: p.businessInfo?.companyName || "",
            companyEmail: p.businessInfo?.companyEmail || "",
            companyPhone: p.businessInfo?.companyPhone || "",
            officeAddress: p.businessInfo?.officeAddress || "",
            companyDescription: p.businessInfo?.companyDescription || "",
            
            personalLinkedIn: p.socialLinks?.personalLinkedIn || "",
            companyLinkedIn: p.socialLinks?.companyLinkedIn || "",
            personalInstagram: p.socialLinks?.personalInstagram || "",
            companyInstagram: p.socialLinks?.companyInstagram || "",
            personalTwitter: p.socialLinks?.personalTwitter || "",
            companyTwitter: p.socialLinks?.companyTwitter || "",
            personalFacebook: p.socialLinks?.personalFacebook || "",
            companyFacebook: p.socialLinks?.companyFacebook || "",
            github: p.socialLinks?.github || "",
            leetcode: p.socialLinks?.leetcode || "",
            behance: p.socialLinks?.behance || "",
            dribbble: p.socialLinks?.dribbble || "",
            portfolioWebsite: p.socialLinks?.portfolioWebsite || "",
          });
          // If profile already has a QR code, track it
          if (p.qrCodeUrl) setQrCodeUrl(p.qrCodeUrl);
          if (p.profilePicture) setExistingAvatarUrl(p.profilePicture);
          if (p.resumeUrl) setExistingResumeUrl(p.resumeUrl);
          setProfile(p);
        }
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setInitialFetchDone(true);
      }
    };

    const fetchSubscription = async () => {
      try {
        const { data } = await axiosClient.get("/subscriptions");
        const subData = data?.data || data;
        if (subData?.status === "expired") {
          setIsExpired(true);
        }
      } catch (err) {
        console.error("Failed to fetch subscription", err);
      }
    };

    if (user && !initialFetchDone) {
      fetchProfile();
      fetchSubscription();
    }
  }, [user, initialFetchDone]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("accountType", form.accountType);
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("bio", form.bio);
      formData.append("city", form.city);
      
      const businessInfo = {
        companyName: form.companyName,
        companyEmail: form.companyEmail,
        companyPhone: form.companyPhone,
        officeAddress: form.officeAddress,
        companyDescription: form.companyDescription,
      };
      
      const socialLinks = {
        personalLinkedIn: form.personalLinkedIn,
        companyLinkedIn: form.companyLinkedIn,
        personalInstagram: form.personalInstagram,
        companyInstagram: form.companyInstagram,
        personalTwitter: form.personalTwitter,
        companyTwitter: form.companyTwitter,
        personalFacebook: form.personalFacebook,
        companyFacebook: form.companyFacebook,
        github: form.github,
        leetcode: form.leetcode,
        behance: form.behance,
        dribbble: form.dribbble,
        portfolioWebsite: form.portfolioWebsite,
      };

      formData.append("businessInfo", JSON.stringify(businessInfo));
      formData.append("socialLinks", JSON.stringify(socialLinks));

      if (profilePictureFile) formData.append("profilePicture", profilePictureFile);
      if (resumeFile) formData.append("resume", resumeFile);

      const { data } = await axiosClient.put("/profile", formData);
      
      // Update QR code URL from response (generated on first save)
      if (data?.data?.qrCodeUrl) {
        setQrCodeUrl(data.data.qrCodeUrl);
        setProfile(prev => ({ ...prev, qrCodeUrl: data.data.qrCodeUrl }));
      }
      if (data?.data?.profilePicture) setExistingAvatarUrl(data.data.profilePicture);
      if (data?.data?.resumeUrl) setExistingResumeUrl(data.data.resumeUrl);

      // Clear pending explicit uploads so the existing logic takes back over smoothly
      setProfilePictureFile(null);
      setResumeFile(null);

      toast.success("Profile updated successfully!");
    } catch (err) {
      if (err.response?.status === 403) {
        setShowUpgradeModal(true);
      } else {
        toast.error(err.response?.data?.message || "Failed to update profile.");
      }
    } finally {
      setLoading(false);
    }
  };

  /* ── QR Action Handlers ─────────────────────────── */
  const handleViewCard = () => {
    if (isExpired) {
      setShowExpiredModal(true);
    } else {
      window.open(`/p/${user?.username}`, "_blank");
    }
  };

  const downloadQR = () => {
    try {
      window.open(`${API_BASE_URL}/api/profile/qr/download`, "_blank");
      toast.success("QR code downloaded!");
    } catch {
      toast.error("Failed to download QR code.");
    }
  };

  const handleShareQR = async () => {
    const profileUrl = `${window.location.origin}/p/${user?.username}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${form.name}'s Digital Card`,
          text: "Check out my digital business card on WavyNova!",
          url: profileUrl,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          toast.error("Failed to share.");
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(profileUrl);
        toast.success("Profile link copied to clipboard!");
      } catch {
        toast.error("Failed to copy link.");
      }
    }
  };

  const isIndividual = form.accountType === "individual";

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-8 max-w-xl mx-auto md:max-w-3xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Profile Settings</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">
          Manage your digital business card identity, contact information, and social links here.
        </p>
      </div>

      {/* ── QR Code Section (only show if profile has QR) ────── */}
      {qrCodeUrl && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]"
        >
          {/* Glassmorphism background effect */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-[80px]" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-purple-500 opacity-[0.05] blur-[60px]" />
          </div>

          <div className="relative p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-9 w-9 rounded-lg bg-[var(--color-accent)] bg-opacity-10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white">Your Digital Card QR</h2>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              {/* QR Image */}
              <div className="shrink-0 rounded-xl bg-white p-3 shadow-lg shadow-black/20">
                {profile.qrCodeUrl ? (
                  <img src={`${API_BASE_URL}${profile.qrCodeUrl}`} alt="QR Code" className="w-44 h-44 object-contain" id="qr-code-image" />
                ) : (
                  <div className="w-44 h-44 flex flex-col items-center justify-center bg-gray-100/50 rounded-lg border border-dashed border-gray-300">
                    <span className="text-gray-400 text-sm font-medium">No QR Generate</span>
                  </div>
                )}
              </div>

              {/* Info + Actions */}
              <div className="flex-1 text-center sm:text-left space-y-4">
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  Scan this QR code to view your digital business card. Share it on your NFC card, email signature, or printed materials.
                </p>
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  <button
                    type="button"
                    onClick={handleViewCard}
                    id="view-digital-card-btn"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[var(--color-accent)]/20 hover:brightness-110 active:scale-[0.97] transition-all duration-150"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Digital Card
                  </button>

                  <button
                    type="button"
                    onClick={downloadQR}
                    id="download-qr-btn"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] active:scale-[0.97] transition-all duration-150"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download QR
                  </button>

                  <button
                    type="button"
                    onClick={handleShareQR}
                    id="share-qr-btn"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] active:scale-[0.97] transition-all duration-150"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Share QR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-8">
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* USER TYPE SELECTOR */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-[var(--color-text-secondary)]">User Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-white cursor-pointer group">
                <input 
                  type="radio" name="accountType" value="individual" 
                  checked={isIndividual} onChange={handleChange}
                  className="w-4 h-4 text-[var(--color-accent)] focus:ring-[var(--color-accent)] bg-[var(--color-bg)] border-[var(--color-border)]" 
                />
                <span className="text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors">Individual</span>
              </label>
              <label className="flex items-center gap-2 text-white cursor-pointer group">
                <input 
                  type="radio" name="accountType" value="business" 
                  checked={!isIndividual} onChange={handleChange}
                  className="w-4 h-4 text-[var(--color-accent)] focus:ring-[var(--color-accent)] bg-[var(--color-bg)] border-[var(--color-border)]" 
                />
                <span className="text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors">Company Owner</span>
              </label>
            </div>
          </div>

          <hr className="border-[var(--color-border)]" />

          {/* UPLOADS */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Profile Picture (JPG, PNG)</label>
              
              {existingAvatarUrl && !profilePictureFile ? (
                <div className="flex items-center gap-4 bg-[var(--color-bg-card)] p-4 rounded-xl border border-[var(--color-border)] file-status">
                  <img
                    src={existingAvatarUrl.startsWith("/") ? `${API_BASE_URL}${existingAvatarUrl}` : existingAvatarUrl}
                    alt="Profile Preview"
                    className="h-14 w-14 rounded-full object-cover border border-[var(--color-border)] profile-preview shrink-0"
                  />
                  <div>
                    <p className="text-sm font-medium text-white flex items-center gap-1.5">
                      Profile picture uploaded <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg></p>
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="text-xs text-[var(--color-accent)] font-medium hover:underline mt-1 bg-transparent border-none p-0 cursor-pointer">
                      Update Photo
                    </button>
                  </div>
                  <input type="file" name="profilePicture" accept="image/jpeg, image/png, image/webp" ref={fileInputRef} onChange={(e) => setProfilePictureFile(e.target.files[0])} className="hidden" />
                </div>
              ) : (
                <div className="space-y-2">
                  {profilePictureFile && <div className="text-xs text-[var(--color-accent)] font-medium">New image selected: {profilePictureFile.name}</div>}
                  <input type="file" name="profilePicture" accept="image/jpeg, image/png, image/webp" ref={fileInputRef} onChange={(e) => setProfilePictureFile(e.target.files[0])} className="w-full text-sm text-[var(--color-text-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-accent)] file:text-white hover:file:bg-[var(--color-accent-hover)] cursor-pointer" />
                </div>
              )}
            </div>
            
            {isIndividual && (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Resume (PDF)</label>
                
                {existingResumeUrl && !resumeFile ? (
                  <div className="flex items-center gap-4 bg-[var(--color-bg-card)] p-4 rounded-xl border border-[var(--color-border)] file-status">
                    <div className="h-12 w-12 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white flex items-center gap-1.5">
                        Resume uploaded <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg></p>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <a href={existingResumeUrl.startsWith("/") ? `${API_BASE_URL}${existingResumeUrl}` : existingResumeUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-white bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-2 py-1 rounded hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors">
                          Download Resume
                        </a>
                        <button type="button" onClick={() => resumeInputRef.current?.click()} className="text-xs text-[var(--color-accent)] font-medium hover:underline bg-transparent border-none p-0 cursor-pointer">
                          Update Resume
                        </button>
                      </div>
                    </div>
                    <input type="file" name="resume" accept="application/pdf" ref={resumeInputRef} onChange={(e) => setResumeFile(e.target.files[0])} className="hidden" />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {resumeFile && <div className="text-xs text-[var(--color-accent)] font-medium">New resume document selected: {resumeFile.name}</div>}
                    <input type="file" name="resume" accept="application/pdf" ref={resumeInputRef} onChange={(e) => setResumeFile(e.target.files[0])} className="w-full text-sm text-[var(--color-text-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-bg-card)] file:text-white border border-[var(--color-border)] hover:file:bg-[var(--color-bg-elevated)] cursor-pointer" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* BASIC INFO */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Basic Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
              <Input label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} required />
              <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} />
              <Input label="City/Location" name="city" value={form.city} onChange={handleChange} />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Personal Description</label>
              <textarea name="bio" rows={4} value={form.bio} onChange={handleChange} className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)] resize-none" placeholder="Tell us about yourself..." />
            </div>
          </div>

          {/* COMPANY INFO (Only if business) */}
          {!isIndividual && (
            <div className="space-y-6 pt-4 border-t border-[var(--color-border)]">
              <h3 className="text-lg font-semibold text-white">Company Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Input label="Company Name" name="companyName" value={form.companyName} onChange={handleChange} />
                <Input label="Company Email" type="email" name="companyEmail" value={form.companyEmail} onChange={handleChange} />
                <Input label="Company Phone" name="companyPhone" value={form.companyPhone} onChange={handleChange} />
                <Input label="Office Address" name="officeAddress" value={form.officeAddress} onChange={handleChange} />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Company Description</label>
                <textarea name="companyDescription" rows={3} value={form.companyDescription} onChange={handleChange} className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)] resize-none" />
              </div>
            </div>
          )}

          {/* SOCIAL LINKS */}
          <div className="space-y-6 pt-4 border-t border-[var(--color-border)]">
            <h3 className="text-lg font-semibold text-white">Social & Web Links</h3>
            
            {/* Common Socials handled dynamically by prefix */}
            <div className="grid md:grid-cols-2 gap-6">
              <Input label={isIndividual ? "LinkedIn" : "Personal LinkedIn"} name="personalLinkedIn" value={form.personalLinkedIn} onChange={handleChange} />
              {!isIndividual && <Input label="Company LinkedIn" name="companyLinkedIn" value={form.companyLinkedIn} onChange={handleChange} />}

              <Input label={isIndividual ? "Twitter (X)" : "Personal Twitter"} name="personalTwitter" value={form.personalTwitter} onChange={handleChange} />
              {!isIndividual && <Input label="Company Twitter" name="companyTwitter" value={form.companyTwitter} onChange={handleChange} />}

              <Input label={isIndividual ? "Instagram" : "Personal Instagram"} name="personalInstagram" value={form.personalInstagram} onChange={handleChange} />
              {!isIndividual && <Input label="Company Instagram" name="companyInstagram" value={form.companyInstagram} onChange={handleChange} />}
              
              <Input label={isIndividual ? "Facebook" : "Personal Facebook"} name="personalFacebook" value={form.personalFacebook} onChange={handleChange} />
              {!isIndividual && <Input label="Company Facebook" name="companyFacebook" value={form.companyFacebook} onChange={handleChange} />}
            </div>

            {/* Individual specific links */}
            {isIndividual && (
              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-[var(--color-border)] border-dashed">
                <Input label="Github" name="github" value={form.github} onChange={handleChange} />
                <Input label="LeetCode" name="leetcode" value={form.leetcode} onChange={handleChange} />
                <Input label="Behance" name="behance" value={form.behance} onChange={handleChange} />
                <Input label="Dribbble" name="dribbble" value={form.dribbble} onChange={handleChange} />
                <Input label="Portfolio Website" name="portfolioWebsite" value={form.portfolioWebsite} onChange={handleChange} />
              </div>
            )}
          </div>

          <div className="pt-6 flex justify-end gap-4">
            <Button type="submit" size="lg" loading={loading} className="w-full sm:w-auto px-8">
              Save Profile
            </Button>
          </div>
        </form>
      </div>

      {/* ── Upgrade Modal ──────────────────────────────── */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
          >
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-white mb-2">Update Limit Reached</h2>
            <p className="text-sm text-[var(--color-text-muted)] mb-6 leading-relaxed">
              You have reached your monthly profile update limit. Upgrade your plan to continue updating your profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => navigate("/dashboard/subscription")}
                className="px-6"
              >
                Upgrade Plan
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowUpgradeModal(false)}
                className="px-6"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Expired Modal ──────────────────────────────── */}
      {showExpiredModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
          >
            <div className="text-5xl mb-4">⏳</div>
            <h2 className="text-xl font-bold text-white mb-2">Subscription Expired</h2>
            <p className="text-sm text-[var(--color-text-muted)] mb-6 leading-relaxed">
              Your subscription has expired. Renew your plan to activate your digital card.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => navigate("/dashboard/subscription")}
                className="px-6"
              >
                Renew Plan
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowExpiredModal(false)}
                className="px-6"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
