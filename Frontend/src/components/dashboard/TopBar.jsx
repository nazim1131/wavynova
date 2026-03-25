import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function TopBar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-6 lg:px-8">
      {/* Left — mobile menu button & logo */}
      <div className="flex items-center gap-4 lg:hidden">
        <button
          onClick={onMenuClick}
          className="p-1 -ml-1 text-[var(--color-text-secondary)] hover:text-white focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">W</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">WavyNova</span>
        </div>
      </div>

      {/* Spacer for desktop */}
      <div className="hidden lg:block w-full" />

      {/* Right — user info & dropdown */}
      <div className="flex items-center gap-4 shrink-0 relative" ref={dropdownRef}>
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-[var(--color-text-primary)]">
            {user?.name || "User"}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            {user?.email || ""}
          </p>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="h-9 w-9 rounded-full bg-[var(--color-accent-muted)] flex items-center justify-center border border-[var(--color-accent)]/20 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition-all"
        >
          <span className="text-sm font-semibold text-[var(--color-accent)]">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </button>

        {/* Dropdown Menu */}
        {menuOpen && (
          <div className="absolute top-12 right-0 mt-2 w-48 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] shadow-xl z-50 overflow-hidden transform opacity-100 scale-100 transition-all origin-top-right">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-sm font-medium text-red-500 hover:bg-white/5 transition-colors focus:outline-none flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
