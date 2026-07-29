import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "../ui/ui";
import { RiArrowRightLine } from "react-icons/ri";
import SideModal from "./SideModal";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "How it works", href: "#how" },
  { label: "Partners", href: "#partners" },
  { label: "About", href: "#about" },
];

export const typographyStyles = {
  h1: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-2xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-snug)",
    color: "var(--color-peach)",
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-base)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
  bodySm: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
} as const;

const isMobile = window.innerWidth > 768;

/* ── Animated hamburger / × button ── */
function MenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  const lineBase: React.CSSProperties = {
    display: "block",
    width: "50px",
    height: "2px",
    background: "var(--color-peach)",
    borderRadius: "2px",
    position: "absolute",
    left: "50%",
    transition:
      "transform 0.38s cubic-bezier(0.77,0,0.175,1), top 0.38s cubic-bezier(0.77,0,0.175,1)",
  };

  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      style={{
        width: "50px",
        height: "50px",
        background: "none",
        border: "none",
        cursor: "pointer",
        position: "relative",
        flexShrink: 0,
      }}
      className="menu-btn-animated"
    >
      {/* Top line — offset right by 5px (≈0.3 cm) by default */}
      <span
        style={{
          ...lineBase,
          top: isOpen ? "19px" : "13px",
          transform: isOpen
            ? "translateX(-50%) rotate(45deg)"
            : "translateX(calc(-50% + 15px))",
        }}
      />
      {/* Bottom line — aligned centre */}
      <span
        style={{
          ...lineBase,
          top: isOpen ? "19px" : "25px",
          transform: isOpen
            ? "translateX(-50%) rotate(-45deg)"
            : "translateX(-50%)",
        }}
      />

      {/* Hover alignment handled via CSS */}
      <style>{`
        .menu-btn-animated:hover span:first-of-type {
          transform: translateX(-50%) !important;
        }
      `}</style>
    </button>
  );
}

/* ── Full-page slide-in modal ── */

/* ── Navbar ── */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: isMobile? "flex" : "block",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "1rem clamp(1rem, 4vw, 3rem)"  : "1rem 2rem",
          background: scrolled ? "rgba(0, 0, 0, 0.2)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          transition: "all var(--duration-normal) var(--ease-standard)",
        }}
      >
        {/* Logo + hamburger */}
        <div
          style={{
            display: "flex",
            justifyContent:
              window.innerWidth > 768 ? "center" : "space-between",
            alignItems: "center",
            gap: "var(--space-8, 1rem)",
          }}
        >
          <span style={{ ...typographyStyles.h1 }}>
            EAT<span style={{ color: "var(--color-accent)" }}>Fresh</span>
          </span>

          <MenuButton
            isOpen={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          />
        </div>

        {/* Nav links */}
        <AnimatePresence>
          {!menuOpen && (
            <motion.ul
              key="navlinks"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: [0.77, 0, 0.175, 1] }}
              style={{
                display: "flex",
                gap: "var(--space-8)",
                listStyle: "none",
              }}
              className="navbar-links"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      ...typographyStyles.body,
                      color: "var(--color-text-secondary)",
                      position: "relative",
                      display: "inline-block",
                      transition: `color var(--duration-fast) var(--ease-standard)`,
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-text-secondary)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Right side */}
        <AnimatePresence>
          {!menuOpen && (
            <motion.div
              key="actions"
              className="navbar-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                display: "flex",
                gap: "var(--space-3)",
                alignItems: "center",
              }}
            >
              <Button variant="ghost" size="sm">
                Log in
              </Button>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                  padding: "6px 22px 6px 6px",
                  borderRadius: "50px",
                  background: "rgba(166,45,14,0.25)",
                  border: "1px solid rgba(166,45,14,0.15)",
                  backdropFilter: "blur(10px)",
                  pointerEvents: "auto",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 25,
                    height: 25,
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary)",
                    flexShrink: 0,
                  }}
                >
                  <RiArrowRightLine color="#ffffff" size={18} />
                </span>
                <span
                  style={{
                    fontSize: "0.9rem",
                    color: "#ffffff",
                    fontFamily: "var(--font-display)",
                    fontWeight: "var(--weight-medium)",
                  }}
                >
                  Order Now
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Slide-in modal */}
      <SideModal isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default Navbar;
