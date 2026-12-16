import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogoMark } from "./LogoMark";
import { scrollToId, scrollToTop } from "../lib/scroll";

const MENU = [
  { n: "01", label: "Home", target: "home" },
  { n: "02", label: "What I Do", target: "#what-i-do" },
  { n: "03", label: "Services", target: "#how-i-work" },
  { n: "04", label: "Portfolio", target: "#vibe-studies" },
  { n: "05", label: "Journal", target: "/journal" },
  { n: "06", label: "About", target: "#the-person" },
  { n: "07", label: "Contact", target: "#contact" },
];

export const MobileMenu = ({ open, onClose }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const go = useCallback(
    (target) => {
      onClose();
      if (target === "/journal") {
        navigate("/journal");
        return;
      }
      if (target === "home") {
        if (pathname === "/") scrollToTop();
        else navigate("/");
        return;
      }
      if (pathname === "/") scrollToId(target);
      else navigate(`/${target}`);
    },
    [onClose, navigate, pathname]
  );

  // Lock background scroll + restore; Escape to close; focus management.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          data-testid="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] bg-ink flex flex-col"
        >
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="flex items-center gap-3">
              <LogoMark className="w-7 h-7" />
              <span className="font-display text-sm tracking-[0.18em] text-cream">
                THE VIBE CURATOR
              </span>
            </span>
            <button
              ref={closeRef}
              data-testid="mobile-menu-close"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-goldlight/20 text-cream/80 hover:text-gold transition-colors duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center px-8" aria-label="Primary">
            <ul className="space-y-2">
              {MENU.map((item, i) => (
                <motion.li
                  key={item.n}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}
                >
                  <button
                    data-testid={`mobile-menu-link-${item.n}`}
                    onClick={() => go(item.target)}
                    className="group flex w-full items-baseline gap-5 py-3 text-left"
                  >
                    <span className="font-sans text-xs tracking-[0.3em] text-gold/70 w-8">
                      {item.n}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl text-cream tracking-wide group-hover:text-gold transition-colors duration-300">
                      {item.label}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="px-8 pb-10 flex flex-col gap-2 border-t border-goldlight/10 pt-6">
            <a
              href="mailto:hello@thevibecurator.me"
              data-testid="mobile-menu-email"
              className="font-sans text-sm text-cream/60 hover:text-gold transition-colors duration-300"
            >
              hello@thevibecurator.me
            </a>
            <a
              href="https://www.linkedin.com/in/thevibecurator"
              target="_blank"
              rel="noreferrer"
              data-testid="mobile-menu-linkedin"
              className="font-sans text-sm text-cream/60 hover:text-gold transition-colors duration-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
