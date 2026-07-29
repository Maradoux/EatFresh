import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { RiArrowRightUpLongLine, RiArrowRightLine } from "react-icons/ri";

const arrowVariants: Variants = {
  initial: {
    opacity: 0,
    x: -10,
    width: 0,
    marginRight: 0,
  },
  hover: {
    opacity: 1,
    x: 0,
    width: 32, 
    marginRight: 2,
    transition: { type: "spring", stiffness: 350, damping: 25 },
  },
};

const linkVariants: Variants = {
  initial: {
    color: "var(--color-text-secondary, #f6caa6)",
    x: 0,
  },
  hover: {
    color: "var(--color-accent, #a62d0e)",
    x: 6, 
    transition: { type: "spring", stiffness: 350, damping: 25 },
  },
};

const modalLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Community", href: "#community" },
  { label: "Menu", href: "#menu" },
  { label: "EATfresh", href: "#eatfresh" },
  { label: "Order now", href: "#order" },
];

const modalLinks2 = [
  { label: "Login", href: "#login" },
  { label: "Register", href: "#register" },
  { label: "FAQs", href: "#FAQs" },
  { label: "Build an Order", href: "#order" },
];

export const typographyStyles = {
  bodySm: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
} as const;

function SideModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [isMobile, setIsMobile] = useState(false);

  /* Responsive screen listener */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /* Close on Escape key */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  /* Freeze document scroll layout while open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="full-screen-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Panel"
          initial={{ opacity: 0, x: "-100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed",
            top: "80px",
            left: 0,
            width: "100vw",
            height: "calc(100vh - 80px)",
            zIndex: 99,
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : "repeat(auto-fit, minmax(280px, 1fr))",
            padding: isMobile
              ? "0.5rem 1.5rem"
              : "clamp(2rem, 5vh, 4rem) clamp(1.5rem, 8vw, 4rem)",
            boxSizing: "border-box",
            background: "transparent",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            overflowY: "auto",
            alignContent: "start",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              maxWidth: "600px",
              gap: "4px",
            }}
          >
            {modalLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial="initial"
                whileHover="hover"
                variants={linkVariants}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-body)",
                  fontSize: isMobile ? "2rem" : "3.5rem",
                  lineHeight: 1.2,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                <motion.span
                  variants={arrowVariants}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    color: "#ffffff",
                    flexShrink: 0,
                  }}
                >
                  <RiArrowRightUpLongLine size={40} />
                </motion.span>
                <span>{link.label}</span>
              </motion.a>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              maxWidth: "600px",
              gap: "4px",
            }}
          >
            {modalLinks2.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial="initial"
                whileHover="hover"
                variants={linkVariants}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-body)",
                  fontSize: isMobile ? "2rem" : "3.5rem",
                  lineHeight: 1.2,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                <motion.span
                  variants={arrowVariants}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    color: "#ffffff",
                    flexShrink: 0,
                  }}
                >
                  <RiArrowRightUpLongLine size={40} />
                </motion.span>
                <span>{link.label}</span>
              </motion.a>
            ))}
          </div>

          <div
            style={{
              display: isMobile ?"flex" : "none",
              alignItems: "center",
              justifyContent: "center",
              gap: "var(--space-3)",
              padding: "6px 22px 6px 6px",
              marginTop: "20px",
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
                textAlign: "center",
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
  );
}

export default SideModal;
