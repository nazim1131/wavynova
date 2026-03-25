import Card from "../common/Card";

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

export default function ProfileCard({ profile }) {
  if (!profile) return null;

  const {
    name = "",
    accountType = "individual",
    bio = "",
    email = "",
    phone = "",
    city = "",
    profilePicture = "",
    resumeUrl = "",
    qrCodeUrl = "",
    businessInfo = {},
  } = profile;

  // Determine avatar initials
  const initials = name ? name.charAt(0).toUpperCase() : "👤";
  const avatarPath = profilePicture ? (profilePicture.startsWith("/") ? `${API_BASE_URL}${profilePicture}` : profilePicture) : "";
  
  const isBusiness = accountType === "business";

  return (
    <Card className="p-0 overflow-hidden relative">
      {/* Cover / Accent Banner */}
      <div className="h-32 w-full bg-gradient-to-r from-[var(--color-accent)] to-indigo-600 opacity-90" />
      
      <div className="px-6 pb-8 sm:px-10">
        {/* Avatar block overlapping the banner */}
        <div className="relative -mt-16 mb-4 flex justify-between items-end">
          <div className="h-32 w-32 rounded-full border-4 border-[var(--color-bg-card)] bg-[var(--color-bg-elevated)] flex items-center justify-center overflow-hidden shadow-lg">
            {avatarPath ? (
              <img
                src={avatarPath}
                alt="Profile"
                className="h-full w-full object-cover profile-avatar"
              />
            ) : (
              <span className="text-4xl font-bold bg-gradient-to-br from-white to-[var(--color-text-secondary)] bg-clip-text text-transparent">
                {initials}
              </span>
            )}
          </div>
        </div>

        {/* Identity Details & QR Code */}
        <div className="mb-6 border-b border-[var(--color-border)] pb-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
              {name}
            </h1>
            
            <div className="flex items-center gap-3 mb-3">
               <span className="px-2.5 py-0.5 rounded-full text-[0.65rem] font-bold uppercase tracking-widest bg-[var(--color-bg-elevated)] text-[var(--color-accent)] border border-[var(--color-border)]">
                 {isBusiness ? "Company" : "Individual"}
               </span>
               {resumeUrl && (
                 <button
                   onClick={() => window.open(resumeUrl.startsWith("/") ? `${API_BASE_URL}${resumeUrl}` : resumeUrl, "_blank")}
                   className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-3 py-1 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] active:scale-[0.97] transition-all duration-150"
                 >
                   📄 Download Resume
                 </button>
               )}
            </div>
            
            {bio && (
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-lg mt-2">
                {bio}
              </p>
            )}
          </div>
          
          {/* QR Code Display */}
          {profile.qrCodeUrl ? (
            <div className="shrink-0 hidden sm:block p-2 bg-white rounded-lg shadow-sm">
              <img src={`${API_BASE_URL}${profile.qrCodeUrl}`} alt="QR Code" className="w-24 h-24 object-contain" />
            </div>
          ) : (
            <div className="shrink-0 hidden sm:block w-28 h-28 bg-[var(--color-bg-elevated)] rounded-xl shadow-inner border border-[var(--color-border)] flex items-center justify-center">
              <span className="text-xs text-[var(--color-text-muted)] p-2 text-center break-words">QR Missing</span>
            </div>
          )}
        </div>

        {/* Contact info grid */}
        <div className="grid sm:grid-cols-2 gap-y-4 gap-x-6">
          {email && (
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">✉️</span>
              <a href={`mailto:${email}`} className="text-white hover:text-[var(--color-accent)] transition-colors truncate">
                {email}
              </a>
            </div>
          )}
          {phone && (
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📞</span>
              <a href={`tel:${phone.replace(/\D/g, '')}`} className="text-white hover:text-[var(--color-accent)] transition-colors truncate">
                {phone}
              </a>
            </div>
          )}
          {city && (
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📍</span>
              <span className="text-[var(--color-text-secondary)] truncate">{city}</span>
            </div>
          )}
        </div>

        {/* Business Info Section */}
        {isBusiness && Object.values(businessInfo).some(Boolean) && (
          <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
            <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-4">
              Company Affiliation
            </h3>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-6 text-sm">
              {businessInfo.companyName && (
                <div className="flex flex-col gap-0.5">
                  <span className="text-[var(--color-text-muted)] text-xs">Company</span>
                  <span className="text-white font-medium">{businessInfo.companyName}</span>
                </div>
              )}
              {businessInfo.companyEmail && (
                <div className="flex flex-col gap-0.5">
                  <span className="text-[var(--color-text-muted)] text-xs">Company Email</span>
                  <a href={`mailto:${businessInfo.companyEmail}`} className="text-[var(--color-accent)] hover:underline truncate">
                    {businessInfo.companyEmail}
                  </a>
                </div>
              )}
              {businessInfo.companyPhone && (
                <div className="flex flex-col gap-0.5">
                  <span className="text-[var(--color-text-muted)] text-xs">Company Phone</span>
                  <a href={`tel:${businessInfo.companyPhone.replace(/\D/g, '')}`} className="text-white truncate">
                    {businessInfo.companyPhone}
                  </a>
                </div>
              )}
              {businessInfo.officeAddress && (
                <div className="flex flex-col gap-0.5 sm:col-span-2">
                  <span className="text-[var(--color-text-muted)] text-xs">Office Address</span>
                  <span className="text-[var(--color-text-secondary)]">{businessInfo.officeAddress}</span>
                </div>
              )}
              {businessInfo.companyDescription && (
                <div className="flex flex-col gap-1 sm:col-span-2 mt-2">
                  <span className="text-[var(--color-text-muted)] text-xs">About Company</span>
                  <span className="text-[var(--color-text-secondary)] leading-relaxed">{businessInfo.companyDescription}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
