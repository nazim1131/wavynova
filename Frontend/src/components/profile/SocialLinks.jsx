import Card from "../common/Card";

export default function SocialLinks({ profile }) {
  if (!profile) return null;

  const isIndividual = profile.accountType === "individual";
  const s = profile.socialLinks || {};

  // Build the unified props depending on account type
  const professional = isIndividual
    ? { 
        linkedin: s.personalLinkedIn, 
        github: s.github, 
        leetcode: s.leetcode, 
        portfolio: s.portfolioWebsite, 
        resume: profile.resumeUrl 
      }
    : { 
        linkedin: s.companyLinkedIn,
        portfolio: s.portfolioWebsite 
      };

  const social = isIndividual
    ? { 
        twitter: s.personalTwitter, 
        instagram: s.personalInstagram, 
        facebook: s.personalFacebook, 
        dribbble: s.dribbble, 
        behance: s.behance 
      }
    : { 
        twitter: s.companyTwitter, 
        instagram: s.companyInstagram, 
        facebook: s.companyFacebook 
      };

  const LINK_CONFIG = {
    linkedin: { icon: "👔", label: "LinkedIn" },
    github: { icon: "💻", label: "GitHub" },
    leetcode: { icon: "⌨️", label: "LeetCode" },
    portfolio: { icon: "🌍", label: "Portfolio" },
    resume: { icon: "📄", label: "Resume" },
    instagram: { icon: "📸", label: "Instagram" },
    facebook: { icon: "👤", label: "Facebook" },
    twitter: { icon: "🐦", label: "X (Twitter)" },
    dribbble: { icon: "🏀", label: "Dribbble" },
    behance: { icon: "🖌️", label: "Behance" },
    website: { icon: "🌐", label: "Website" },
  };

  // Filter out empty URLs
  const activeProfessional = Object.entries(professional).filter(([_, val]) => !!val);
  const activeSocial = Object.entries(social).filter(([_, val]) => !!val);

  const hasProfessional = activeProfessional.length > 0;
  const hasSocial = activeSocial.length > 0;

  if (!hasProfessional && !hasSocial) return null;

  const renderLinkItem = (key, url) => {
    if (!url) return null;
    const config = LINK_CONFIG[key] || { icon: "🔗", label: key };
    
    // Add BASE_URL if local path is passed (like /uploads/...)
    const href = url.startsWith("/") 
      ? `http://localhost:5000${url}`
      : (url.startsWith("http") ? url : `https://${url}`);
      
    // Better display for raw URLs
    let displayUrl = url.replace(/^https?:\/\/(www\.)?/, '');
    if (url.startsWith("/")) displayUrl = "Download PDF";

    return (
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card)] transition-colors group"
      >
        <div className="h-10 w-10 shrink-0 rounded-lg bg-[var(--color-bg)] flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white tracking-wide">{config.label}</p>
          <p className="text-xs text-[var(--color-text-muted)] truncate block w-full mt-0.5">
            {displayUrl}
          </p>
        </div>
        <div className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors shrink-0">
          →
        </div>
      </a>
    );
  };

  return (
    <Card className="space-y-8 p-6 sm:p-8">
      {hasProfessional && (
        <div>
          <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 px-1">
            Professional
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {activeProfessional.map(([key, value]) => renderLinkItem(key, value))}
          </div>
        </div>
      )}

      {hasSocial && (
        <div className={hasProfessional ? "pt-2 border-t border-dashed border-[var(--color-border)]" : ""}>
          <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 px-1">
            Social & Reach
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {activeSocial.map(([key, value]) => renderLinkItem(key, value))}
          </div>
        </div>
      )}
    </Card>
  );
}
