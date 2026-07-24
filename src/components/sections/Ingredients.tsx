import { useState, useEffect, useLayoutEffect, useRef, useCallback, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";
import { Text } from "../ui/ui";

interface Ingredient {
  item: string;
  imgSrc: string;
}

interface Dish {
  heroText: string;
  ingredients: Ingredient[];
  heroImage: string;
}

const dishes: Dish[] = [
  {
    heroText:
      "Lemon Herb Garlic Chicken W/ Organic Quinoa And Grilled Asparagus",
    heroImage: "src/assets/images/bowl-1.avif",
    ingredients: [
      { item: "Veggies", imgSrc: "src/assets/images/hero-vegetables.png" },
      { item: "Proteins", imgSrc: "src/assets/images/bowl-proteins.png" },
      { item: "Grains", imgSrc: "src/assets/images/hero-grains.png" },
      { item: "Fruit", imgSrc: "src/assets/images/bowl-fruit.png" },
      { item: "Herb", imgSrc: "src/assets/images/bowl-herbs.png" },
      { item: "Sauce", imgSrc: "src/assets/images/bowl-sauce.png" },
    ],
  },
  {
    heroText: "Southwest Bean & Quinoa Salad",
    heroImage: "src/assets/images/bowl-2.avif",
    ingredients: [
      { item: "Asparagus", imgSrc: "src/assets/images/bowl-asparagus.png" },
      { item: "Chicken", imgSrc: "src/assets/images/bowl-proteins.png" },
      { item: "Veggies", imgSrc: "src/assets/images/hero-vegetables.png" },
      { item: "Herbs", imgSrc: "src/assets/images/bowl-herbs.png" },
      { item: "CousCous", imgSrc: "src/assets/images/bowl-couscous.png" },
      { item: "Olives", imgSrc: "src/assets/images/bowl-olives.png" },
    ],
  },
];

const STAGE_H = 740;

// ─── Pure Math Arc Position Generator ──────────────────────────────────────────
// Desktop: UNCHANGED
function getDesktopArcPoint(
  index: number,
  total: number,
  side: "left" | "right",
) {
  const radiusX = 420;
  const radiusY = 220;

  const angleStep = 0.45;
  const startAngle = -((total - 1) * angleStep) / 1;
  const angle = startAngle + index * angleStep;

  const y = Math.sin(angle) * radiusY;
  const arcX = Math.cos(angle) * radiusX;
  const x = side === "left" ? -arcX : arcX;

  return { x, y };
}

// Mobile: Smooth parabolic arc curve math wrapping top & bottom of bowl
function getMobileArcPoint(
  index: number,
  total: number,
  position: "top" | "bottom",
) {
  const spreadX = 100; // Spacing between chips on mobile
  const x = (index - (total - 1) / 2) * spreadX;

  // Parabolic arch: curves downward on top, upward on bottom
  const arcHeight = 14;
  const normalizedX = index - (total - 1) / 2;
  const y =
    normalizedX * normalizedX * (position === "top" ? arcHeight : -arcHeight);

  return { x, y };
}

// ─── SVG Arc Path Strings ──────────────────────────────────────────────────────
const DESKTOP_ARC_D =
  "M 94 1029 C -3.525 817.719 -8.8364 699.077 13.9761 584.25 C 36.7887 469.424 87.0478 361.822 160.463 270.631 C 233.878 179.44 328.27 107.368 435.579 60.5671 C 542.888 13.7663 659.929 -6.3733 776.709 1.8675 C 893.49 10.1084 1006.54 46.4849 1106.22 107.892 C 1205.89 169.299 1289.22 253.912 1349.1 354.51 C 1408.99 455.107 1443.64 568.7 1450.1 685.593 C 1456.56 802.485 1400 950 1358 1029";

// Desktop Chip Component (UNCHANGED)
function Chip({
  item,
  imgSrc,
  side,
  rowIndex,
  animKey,
  arcPt,
}: {
  item: string;
  imgSrc: string;
  side: "left" | "right";
  rowIndex: number;
  animKey: string;
  arcPt: { x: number; y: number };
}) {
  const enterX = side === "left" ? arcPt.x - 60 : arcPt.x + 60;

  return (
    <motion.div
      key={animKey}
      initial={{ opacity: 0, x: enterX, y: arcPt.y }}
      animate={{ opacity: 1, x: arcPt.x, y: arcPt.y }}
      exit={{
        opacity: 0,
        x: arcPt.x + (side === "left" ? 40 : -40),
        y: arcPt.y,
      }}
      transition={{
        duration: 0.44,
        delay: rowIndex * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={
        {
          position: "absolute",
          top: "27%",
          left: "50%",
          marginLeft: "-75px",
          marginTop: "-24px",
          display: "flex",
          alignItems: "center",
          gap: "0.6rem",
          background: "rgba(18,18,18,0.78)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: "14px",
          padding: "0.5rem 1rem 0.5rem 0.5rem",
          minWidth: "150px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          userSelect: "none",
          zIndex: 4,
          cursor: "default",
        } as CSSProperties
      }
    >
      <span
        style={{
          width: 40,
          height: 40,
          borderRadius: "10px",
          background: "rgba(255,255,255,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <img
          src={imgSrc}
          alt={item}
          style={{ width: 30, height: 30, objectFit: "contain" }}
          onError={(e) =>
            ((e.target as HTMLImageElement).style.display = "none")
          }
        />
      </span>
      <span
        style={{
          color: "#ffffff",
          fontSize: "0.9rem",
          fontFamily: "var(--font-display)",
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        {item}
      </span>
    </motion.div>
  );
}

// Mobile Chips Component with clean dashed arc line
function MobileChips({
  chips,
  position,
  animKey,
}: {
  chips: Ingredient[];
  position: "top" | "bottom";
  animKey: number;
}) {
  const enterY = position === "top" ? -20 : 20;

  return (
    <div style={{ position: "relative", width: "100%", height: "100px" }}>
      {/* Dashed Arc line matching Image 1 */}
      <svg
        viewBox="0 0 360 60"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <path
          d={
            position === "top"
              ? "M 90 45 Q 180 5 330 45" // Curve bowing up under bowl
              : "M 90 45 Q 140 55 330 15" // Curve bowing down over bowl
          }
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
      </svg>

      <AnimatePresence mode="sync">
        {chips.map((ing, i) => {
          const pt = getMobileArcPoint(i, chips.length, position);
          return (
            <motion.div
              key={`mob-${position}-${i}-${animKey}`}
              initial={{ opacity: 0, y: enterY }}
              animate={{ opacity: 1, y: pt.y }}
              exit={{ opacity: 0, y: -enterY }}
              transition={{
                duration: 0.38,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: "absolute",
                top: position === "top" ? "12%" : "25%",
                left: "50%",
                transform: `translateX(${pt.x}px)`,
                marginLeft: "-52px",
                marginTop: "-18px",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                background: "rgba(18,18,18,0.85)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "12px",
                padding: "0.35rem 0.75rem 0.35rem 0.35rem",
                boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
                userSelect: "none",
                zIndex: 4,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "8px",
                  background: "rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  overflow: "hidden",
                }}
              >
                <img
                  src={ing.imgSrc}
                  alt={ing.item}
                  style={{ width: 18, height: 18, objectFit: "contain" }}
                  onError={(e) =>
                    ((e.target as HTMLImageElement).style.display = "none")
                  }
                />
              </span>
              <span
                style={{
                  color: "#fff",
                  fontSize: "0.8rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                {ing.item}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function ArrowBtn({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={side === "left" ? "Previous dish" : "Next dish"}
      style={{
        position: "absolute",
        top: "55%",
        y: "-50%",
        [side]: "12px",
        zIndex: 10,
        width: 42,
        height: 42,
        borderRadius: "50%",
        background: hov ? "rgba(166,45,14,0.55)" : "rgba(28,28,28,0.78)",
        border: hov
          ? "1px solid rgba(166,45,14,0.8)"
          : "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(12px)",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        outline: "none",
        transition: "background 0.2s, border 0.2s",
      }}
    >
      {side === "left" ? (
        <RiArrowLeftLine size={20} />
      ) : (
        <RiArrowRightLine size={20} />
      )}
    </motion.button>
  );
}

function useWindowWidth() {
  const [w, setW] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h, { passive: true });
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

export function Ingredients() {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const width = useWindowWidth();
  const isMobile = width < 768;
  const total = dishes.length;

  const go = useCallback(
    (dir: "prev" | "next") => {
      if (animating) return;
      setAnimating(true);
      setAnimKey((k) => k + 1);
      setTimeout(() => {
        setIndex((i) =>
          dir === "next" ? (i + 1) % total : (i - 1 + total) % total,
        );
        setAnimating(false);
      }, 440);
    },
    [animating, total],
  );

  const prev = useCallback(() => go("prev"), [go]);
  const next = useCallback(() => go("next"), [go]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [prev, next]);

  const dish = dishes[index];
  const half = Math.ceil(dish.ingredients.length / 2);
  const leftIngs = dish.ingredients.slice(0, half);
  const rightIngs = dish.ingredients.slice(half);

  return (
    <section
      id="dish-showcase"
      style={{
        position: "relative",
        padding: isMobile ? "var(--space-4) 0.5rem" : "var(--space-16)",
        height: isMobile ? "100vh" : "180vh",
        maxHeight: isMobile ? "none" : "1100px",
        marginBottom: "20px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ① Pill */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingTop: isMobile ? "var(--space-2)" : "var(--space-8)",
          zIndex: 5,
          position: "relative",
        }}
      >
        <Text
          variant="bodySm"
          style={{
            color: "#f0e0d0",
            border: "1px solid rgba(255,255,255,0.22)",
            padding: "0.45rem 1.2rem",
            borderRadius: "24px",
            marginBottom: "10px",
            fontSize: "0.85rem",
            fontWeight: 500,
          }}
        >
          Ingredients That Matter
        </Text>
      </div>

      {/* Desktop Background Arc SVG (UNCHANGED) */}
      {!isMobile && (
        <svg
          viewBox="2.76826 0.0675468 1448 1029"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            top: "20%",
            width: "100%",
            height: `${STAGE_H}px`,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <defs>
            <linearGradient
              id="desktopArcGradient"
              x1="662.329"
              y1="-29.312"
              x2="668.5"
              y2="1258.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.09" stopColor="#0B0B0B" />
              <stop offset="0.49" stopColor="#BEB1AC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g transform="translate(726.77 0) scale(0.65 1) translate(-726.77 0)">
            <path
              d={DESKTOP_ARC_D}
              fill="none"
              stroke="url(#desktopArcGradient)"
              strokeWidth="4"
            />
          </g>
        </svg>
      )}

      {/* ② Title */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          textAlign: "center",
          marginBottom: 0,
          minHeight: "auto",
          height: isMobile ? "100px" : "200px",
          padding: isMobile ? "0.75rem 1rem" : 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.h2
            key={`title-${animKey}`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontSize: isMobile ? "1.9rem" : "clamp(1.6rem, 4vw, 2.3rem)",
              fontWeight: 300,
              color: "#ffffff",
              lineHeight: 1.15,
              maxWidth: isMobile ? "400px" : "600px",
            }}
          >
            {dish.heroText}
          </motion.h2>
        </AnimatePresence>
      </div>

      {/* ③ Stage */}
      {isMobile ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            width: "100%",
            margin: "0 auto",
            paddingTop: "1.5rem",
          }}
        >
          {/* Top Ingredients Arc */}
          <MobileChips chips={leftIngs} position="top" animKey={animKey} />

          {/* Center Image Bowl - Unclipped Circle */}
          <div
            style={{
              position: "relative",
              width: "260px",
              height: "260px",
              margin: "0.5rem auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`img-${animKey}`}
                src={dish.heroImage}
                alt={dish.heroText}
                initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.82 }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.65))",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0";
                }}
              />
            </AnimatePresence>
          </div>

          {/* Bottom Ingredients Arc */}
          <MobileChips chips={rightIngs} position="bottom" animKey={animKey} />
        </div>
      ) : (
        /* DESKTOP VIEW (UNCHANGED) */
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "1100px",
            margin: "auto",
            height: `${STAGE_H}px`,
          }}
        >
          {/* Left Arc Chips */}
          <AnimatePresence mode="sync">
            {leftIngs.map((ing, i) => (
              <Chip
                key={`left-${i}-${animKey}`}
                animKey={`left-${i}-${animKey}`}
                item={ing.item}
                imgSrc={ing.imgSrc}
                side="left"
                rowIndex={i}
                arcPt={getDesktopArcPoint(i, leftIngs.length, "left")}
              />
            ))}
          </AnimatePresence>

          {/* Center Dish Image */}
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "clamp(360px, 80%, 580px)",
              borderRadius: "50%",
              overflow: "hidden",
              zIndex: 2,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`img-${animKey}`}
                src={dish.heroImage}
                alt={dish.heroText}
                initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.82 }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: "100%",
                  height: "80%",
                  objectFit: "cover",
                  display: "block",
                  filter: "drop-shadow(0 24px 56px rgba(0,0,0,0.70))",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0";
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.95) 100%)",
                  pointerEvents: "none",
                }}
              />
            </AnimatePresence>
          </div>

          {/* Right Arc Chips */}
          <AnimatePresence mode="sync">
            {rightIngs.map((ing, i) => (
              <Chip
                key={`right-${i}-${animKey}`}
                animKey={`right-${i}-${animKey}`}
                item={ing.item}
                imgSrc={ing.imgSrc}
                side="right"
                rowIndex={i}
                arcPt={getDesktopArcPoint(i, rightIngs.length, "right")}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Navigation Arrows */}
      <ArrowBtn side="left" onClick={prev} />
      <ArrowBtn side="right" onClick={next} />
    </section>
  );
}

export default Ingredients;
