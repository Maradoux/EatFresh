import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiArrowRightUpLongLine } from "react-icons/ri";

const arrowVariants = {
  initial: {
    opacity: 0,
    x: -6,
  },
  hover: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

const modalLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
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
    <>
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
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 2fr))",
              padding: "clamp(2rem, 5vh, 4rem) clamp(1.5rem, 8vw, 4rem)",
              boxSizing: "border-box",
              background: "transparent",
              backgroundSize: "400% 400%",
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              overflowY: "auto",
            }}
          >
            {/* Links container column layout */}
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
                  animate="initial"
                  transition={{
                    delay: 0.15 + i * 0.07,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "12px",
                    color: "var(--color-text-secondary, #f6caa6)",
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(3rem, 2.5vw, 4rem)",
                    textDecoration: "none",
                    transition: "all 0.25s cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color =
                      "var(--color-accent, #a62d0e)";
                    e.currentTarget.style.paddingLeft = "24px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--color-text-secondary)";
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.paddingLeft = "1rem";
                  }}
                >
                  <motion.span
                    variants={arrowVariants}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      color: "var(--color-orange)",
                    }}
                  >
                    <RiArrowRightUpLongLine size={30} />
                  </motion.span>

                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* Links container column2 layout */}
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
                  animate="initial"
                  transition={{
                    delay: 0.15 + i * 0.07,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "12px",
                    color: "var(--color-text-secondary, #f6caa6)",
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(3rem, 2.5vw, 4rem)",
                    textDecoration: "none",
                    transition: "all 0.25s cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color =
                      "var(--color-accent, #a62d0e)";
                    e.currentTarget.style.paddingLeft = "24px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--color-text-secondary)";
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.paddingLeft = "1rem";
                  }}
                >
                  <motion.span
                    variants={arrowVariants}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      color: "var(--color-orange)",
                    }}
                  >
                    <RiArrowRightUpLongLine size={30} />
                  </motion.span>
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default SideModal;
