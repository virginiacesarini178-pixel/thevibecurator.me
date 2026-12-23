import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogoMark } from "./LogoMark";
import { MobileMenu } from "./MobileMenu";
import { scrollToId, scrollToTop } from "../lib/scroll";

const LINKS = [
  { label: "What I Do", href: "#what-i-do" },
  { label: "Services", href: "#how-i-work" },
  { label: "Portfolio", href: "#vibe-studies" },
  { label: "About", href: "#the-person" },
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (hash) => {
    if (pathname === "/") {
      scrollToId(hash);
    } else {
      navigate(`/${hash}`);
    }
  };

  const goHome = () => {
    if (pathname === "/") {
      scrollToTop();
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-3 sm:px-6">
        <motion.header
          data-motion-intro
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-6xl"
          data-testid="navbar"
        >
          <div className="backdrop-blur-xl bg-ink/75 border border-goldlight/15 rounded-full pl-5 pr-2 py-2 flex items-center justify-between gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <button
              data-testid="nav-logo"
              onClick={goHome}
              className="flex items-center gap-3 group shrink-0"
              aria-label="The Vibe Curator — home"
            >
              <LogoMark className="w-7 h-7 transition-transform duration-700 group-hover:rotate-180" />
              <span className="font-display text-[11px] sm:text-sm tracking-[0.16em] text-cream whitespace-nowrap">
                THE VIBE CURATOR
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
              {LINKS.map((l) => (
                <button
                  key={l.href}
                  data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => go(l.href)}
                  className="font-sans text-[11px] uppercase tracking-[0.18em] text-cream/60 hover:text-gold transition-colors duration-500 whitespace-nowrap"
                >
                  {l.label}
                </button>
              ))}
              <Link
                to="/journal"
                data-testid="nav-link-journal"
                className="font-sans text-[11px] uppercase tracking-[0.18em] text-cream/60 hover:text-gold transition-colors duration-500 whitespace-nowrap"
              >
                Journal
              </Link>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile: persistent Journal link */}
              <Link
                to="/journal"
                data-testid="nav-journal-mobile"
                className="lg:hidden font-sans text-[11px] uppercase tracking-[0.18em] text-cream/75 hover:text-gold transition-colors duration-300 whitespace-nowrap px-1 py-2"
              >
                Journal
              </Link>

              <button
                data-testid="nav-cta-button"
                onClick={() => go("#contact")}
                className="hidden sm:block rounded-full bg-gold text-ink font-sans text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-2.5 hover:bg-goldlight transition-colors duration-500 whitespace-nowrap"
              >
                Start a conversation
              </button>

              {/* Mobile: hamburger */}
              <button
                data-testid="nav-hamburger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full text-cream/85 hover:text-gold transition-colors duration-300"
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
                  <path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </motion.header>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
