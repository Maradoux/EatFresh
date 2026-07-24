"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  EATFRESH — SectionSidebar.tsx
 *  Vertical section-by-section nav with swipe/scroll support.
 *
 *  Usage:
 *    <SectionSidebar sections={SECTIONS} />
 *
 *  Each section needs id="<id>" on the wrapping <section> element.
 *  The sidebar tracks the active section via IntersectionObserver
 *  and animates the indicator between items with Framer Motion.
 *
 *  Drop-in: wraps in a fixed right-edge panel, zero layout impact.
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────

export interface SidebarSection {
  id:    string;   // matches the <section id="..."> on page
  label: string;   // display label in sidebar
}

interface SectionSidebarProps {
  sections:        SidebarSection[];
  threshold?:      number;   // IntersectionObserver threshold (0–1), default 0.4
  offsetRight?:    number;   // px from right edge, default 32
  hideOnMobile?:   boolean;  // hide below 768px, default true
}



// const SPRING = { stiffness: 380, damping: 34, mass: 0.6 };

// ─── Component ───────────────────────────────────────────────

export function SectionSidebar({
  sections,
  threshold    = 0.4,
  offsetRight  = 32,
  hideOnMobile = true,
}: SectionSidebarProps) {
  const [activeId,  setActiveId]  = useState<string>(sections[0]?.id ?? "");
  const [hovered,   setHovered]   = useState<string | null>(null);
  const [visible,   setVisible]   = useState(false);

  // ── Touch / swipe state ──────────────────────────────────────
  const touchStartY = useRef<number>(0);
  const touchStartTime = useRef<number>(0);
  const isSwiping   = useRef(false);

  // ── Fade-in sidebar after a small delay (avoids flash on mount)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  // ── IntersectionObserver — tracks which section is in view ──
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        {
          rootMargin: "-10% 0px -50% 0px",
          threshold,
        }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections, threshold]);

  // ── Scroll to section on click ───────────────────────────────
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  }, []);

  // ── Swipe handler (for touch devices) ───────────────────────
  function handleTouchStart(e: React.TouchEvent) {
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    isSwiping.current = false;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const dy       = touchStartY.current - e.changedTouches[0].clientY;
    const dt       = Date.now() - touchStartTime.current;
    const velocity = Math.abs(dy) / dt;          // px/ms
    const isSwipe  = Math.abs(dy) > 30 || velocity > 0.3;

    if (!isSwipe) return;

    const currentIndex = sections.findIndex((s) => s.id === activeId);
    const next = dy > 0
      ? sections[currentIndex + 1]   // swipe up → next section
      : sections[currentIndex - 1];  // swipe down → prev section

    if (next) scrollTo(next.id);
  }

  // ── Keyboard nav ─────────────────────────────────────────────
  function handleKeyDown(e: React.KeyboardEvent, id: string) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollTo(id);
    }
  }

  // const activeIndex = sections.findIndex((s) => s.id === activeId);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
          aria-label="Section navigation"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            position:  "fixed",
            top:       "50%",
            right:     offsetRight,
            transform: "translateY(-50%)",
            zIndex:    40,
            display:   hideOnMobile ? "none" : "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap:       0,
            // Show on tablet+
            ...(hideOnMobile && { ["@media (min-width: 768px)" as string]: { display: "flex" } }),
          }}
        >
          {/* Force show on md+ via inline media query polyfill */}
          <style>{`
            @media (min-width: 768px) {
              [data-eatfresh-sidebar] { display: flex !important; }
            }
          `}</style>

          <div
            data-eatfresh-sidebar
            style={{
              display:       "flex",
              flexDirection: "column",
              alignItems:    "flex-end",
              gap:           0,
            }}
          >
            {sections.map((section, i) => {
              const isActive  = section.id === activeId;
              const isHovered = section.id === hovered;

              return (
                <motion.button
                  key={section.id}
                  role="link"
                  aria-current={isActive ? "location" : undefined}
                  tabIndex={0}
                  onClick={() => scrollTo(section.id)}
                  onKeyDown={(e) => handleKeyDown(e, section.id)}
                  onMouseEnter={() => setHovered(section.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    display:        "flex",
                    alignItems:     "center",
                    justifyContent: "flex-end",
                    gap:            "var(--space-4, 16px)",
                    background:     "transparent",
                    border:         "none",
                    cursor:         "pointer",
                    padding:        "var(--space-2, 8px) 0",
                    userSelect:     "none",
                    outline:        "none",
                  }}
                >
                  {/* Label */}
                  <motion.span
                    animate={{
                      color:   isActive
                        ? "var(--color-primary, #a62d0e)"
                        : isHovered
                          ? "var(--color-peach, #f6caa6)"
                          : "var(--color-text-secondary, #b09080)",
                      fontWeight: isActive ? 600 : 400,
                      x:          isHovered && !isActive ? -2 : 0,
                    }}
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                    style={{
                      fontFamily:    "var(--font-body, 'Alegreya Sans', serif)",
                      fontSize:      "var(--text-sm, 14px)",
                      letterSpacing: "0.02em",
                      lineHeight:    1,
                      minWidth:      "72px",
                      textAlign:     "right",
                    }}
                  >
                    {section.label}
                  </motion.span>

                  {/* Indicator */}
                  <div
                    style={{
                      position: "relative",
                      width:    "28px",
                      height:   "20px",
                      display:  "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      flexShrink: 0,
                    }}
                  >
                    {isActive ? (
                      /* Active — animated wave/tilde SVG */
                      <motion.svg
                        key="wave"
                        viewBox="0 0 28 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ width: 28, height: 14, overflow: "visible" }}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                      >
                        <motion.path
                          d="M2 7 C5 3, 9 11, 13 7 C17 3, 21 11, 26 7"
                          stroke="var(--color-primary, #a62d0e)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          fill="none"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.5, ease: [0, 0, 0.2, 1], delay: 0.05 }}
                        />
                      </motion.svg>
                    ) : (
                      /* Inactive — short dash */
                      <motion.div
                        key="dash"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{
                          opacity:  isHovered ? 1 : 0.5,
                          scaleX:   1,
                          width:    isHovered ? "22px" : "16px",
                        }}
                        exit={{ opacity: 0, scaleX: 0 }}
                        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                        style={{
                          height:       "1.5px",
                          background:   isHovered
                            ? "var(--color-peach, #f6caa6)"
                            : "var(--color-muted, #6b4030)",
                          borderRadius: "2px",
                          transformOrigin: "right",
                        }}
                      />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────────
//  USAGE EXAMPLE (remove before shipping)
// ─────────────────────────────────────────────────────────────
//
//  1. Define your sections (match actual <section id="..."> values):
//
//     export const PAGE_SECTIONS: SidebarSection[] = [
//       { id: "fresh",       label: "Fresh"       },
//       { id: "source",      label: "Source"      },
//       { id: "goals",       label: "Goals"       },
//       { id: "trusted",     label: "Trusted"     },
//       { id: "lifestyle",   label: "Lifestyle"   },
//       { id: "ingredients", label: "Ingredients" },
//       { id: "our-family",  label: "Our Family"  },
//       { id: "table",       label: "Table"       },
//     ];
//
//  2. Place the sidebar once in your layout (outside all sections):
//
//     export default function RootLayout({ children }) {
//       return (
//         <>
//           <SectionSidebar sections={PAGE_SECTIONS} />
//           <main>{children}</main>
//         </>
//       );
//     }
//
//  3. Tag your sections:
//
//     <section id="fresh">...</section>
//     <section id="source">...</section>
//     ...
//
//  Props:
//    sections     — SidebarSection[] (required)
//    threshold    — IntersectionObserver threshold, default 0.4
//    offsetRight  — px from right edge, default 32
//    hideOnMobile — hides below 768px, default true
// ─────────────────────────────────────────────────────────────