import { useRef, useState, useEffect } from "react";

// ─── Typography tokens ────────────────────────────────────────────────────────

export const typographyStyles = {
  displayMd: {
    fontFamily: "var(--font-display)",
    fontWeight: "var(--weight-light)",
    lineHeight: "var(--leading-snug)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  bodySm: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
} as const;

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Review {
  name: string;
  title: string;
  comment: string;
}

const reviews: Review[] = [
  {
    name: "Sarah Jenkins",
    title: "A game-changer for busy weeknights!",
    comment:
      "I've been using EATfresh for a few weeks now, and it's completely transformed how we eat. The meals taste like they were prepared by a personal chef, yet they take zero effort on my end. Highly recommend their subscription if you value quality and convenience!",
  },
  {
    name: "Marcus Adebayo",
    title: "Incredible flavor and freshness!",
    comment:
      "I ordered the chicken thali and was blown away by the portion size and the rich flavors. You can really tell they prioritize high-quality ingredients. It's exactly what I needed to maintain a healthy diet without the hassle of cooking.",
  },
  {
    name: "Chloe Tan",
    title: "Perfect for healthy eaters",
    comment:
      "EATfresh makes incorporating healthy meals into my routine so stress-free. The salads and fresh fruit bowls always taste crisp, and the rotating menu keeps things exciting. Great service and beautiful, hygienic packaging every single time!",
  },
  {
    name: "Sarah Jenkins",
    title: "A game-changer for busy weeknights!",
    comment:
      "I've been using EATfresh for a few weeks now, and it's completely transformed how we eat. The meals taste like they were prepared by a personal chef, yet they take zero effort on my end. Highly recommend their subscription if you value quality and convenience!",
  },
  {
    name: "Marcus Adebayo",
    title: "Incredible flavor and freshness!",
    comment:
      "I ordered the chicken thali and was blown away by the portion size and the rich flavors. You can really tell they prioritize high-quality ingredients. It's exactly what I needed to maintain a healthy diet without the hassle of cooking.",
  },
  {
    name: "Chloe Tan",
    title: "Perfect for healthy eaters",
    comment:
      "EATfresh makes incorporating healthy meals into my routine so stress-free. The salads and fresh fruit bowls always taste crisp, and the rotating menu keeps things exciting. Great service and beautiful, hygienic packaging every single time!",
  },
  {
    name: "Sarah Jenkins",
    title: "A game-changer for busy weeknights!",
    comment:
      "I've been using EATfresh for a few weeks now, and it's completely transformed how we eat. The meals taste like they were prepared by a personal chef, yet they take zero effort on my end. Highly recommend their subscription if you value quality and convenience!",
  },
  {
    name: "Marcus Adebayo",
    title: "Incredible flavor and freshness!",
    comment:
      "I ordered the chicken thali and was blown away by the portion size and the rich flavors. You can really tell they prioritize high-quality ingredients. It's exactly what I needed to maintain a healthy diet without the hassle of cooking.",
  },
  {
    name: "Chloe Tan",
    title: "Perfect for healthy eaters",
    comment:
      "EATfresh makes incorporating healthy meals into my routine so stress-free. The salads and fresh fruit bowls always taste crisp, and the rotating menu keeps things exciting. Great service and beautiful, hygienic packaging every single time!",
  },
];

// ─── useWindowWidth hook ──────────────────────────────────────────────────────

// ─── Single review card ───────────────────────────────────────────────────────

const glassCardStyle: React.CSSProperties = {
  background: "rgba(55,55,55, 0.55)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "24px",
  padding: "0.5rem",
  height: "100%",
  width: "100%",
  maxWidth: "400px",
  boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
};

function ReviewCard({ item }: { item: Review }) {
  return (
    <div style={glassCardStyle}>
      <div
        style={{
          background: "black",
          padding: "1.5rem",
          height: "270px",
          borderRadius: "24px",
          display: "flex",
          alignItems: "start",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        {/* Name */}
        <h4
          style={{
            color: "#ffffff",
            margin: 0,
            fontSize: "1rem",
            fontFamily: "var(--font-display)",
            fontWeight: "var(--weight-light)",
          }}
        >
          {item.name}
        </h4>
        {/* Review title */}
        <span
          style={{
            color: "var(--color-primary)",
            fontSize: "0.78rem",
            fontFamily: "var(--font-body)",
          }}
        >
          {item.title}
        </span>
        {/* Comment */}
        <p
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "0.875rem",
            lineHeight: 1,
            textAlign: "left",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}
        >
          {item.comment}
        </p>
      </div>
    </div>
  );
}

// ─── Drag-to-scroll slider (mobile + tablet) ──────────────────────────────────

export function ReviewSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Determine how many items appear on screen explicitly at once
  let visibleCount = 3; // Desktop Default
  if (width < 768) {
    visibleCount = 1; // Phone
  } else if (width < 1024) {
    visibleCount = 2; // Tablet
  }

  function onPointerDown(e: React.PointerEvent) {
    if (!trackRef.current) return;
    isDragging.current = true;
    startX.current = e.clientX;
    scrollLeft.current = trackRef.current.scrollLeft;
    trackRef.current.setPointerCapture(e.pointerId);
    trackRef.current.style.cursor = "grabbing";
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging.current || !trackRef.current) return;
    trackRef.current.scrollLeft =
      scrollLeft.current - (e.clientX - startX.current);
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!trackRef.current) return;
    isDragging.current = false;
    trackRef.current.releasePointerCapture(e.pointerId);
    trackRef.current.style.cursor = "grab";
  }

  // Card width: on mobile we show 1 card filling ~88vw, on tablet ~46vw each
  const gapValue = 20; 
  const cardWidth = `calc((100% - ${(visibleCount - 1) * gapValue}px) / ${visibleCount})`;

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      {/* Drag / Swipe hint — only indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          paddingRight: "var(--space-6)",
          marginBottom: "var(--space-3)",
        }}
      >
        <span
          style={{
            background: "rgba(166,45,14,0.18)",
            border: "1px solid rgba(166,45,14,0.40)",
            borderRadius: "var(--radius-full)",
            color: "var(--color-peach)",
            fontSize: "11px",
            fontFamily: "var(--font-body)",
            fontWeight: "600",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "4px 14px",
            pointerEvents: "none",
          }}
        >
          {typeof window !== "undefined" && 'ontouchstart' in window ? "Swipe!" : "Drag!"}
        </span>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          display: "flex",
          gap: "var(--space-4)",
          overflowX: "scroll",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollBehavior: "smooth",
          cursor: "grab",
          paddingLeft: "var(--space-6)",
          paddingRight: "var(--space-6)",
          paddingBottom: "4px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>{`
          #review-track::-webkit-scrollbar { display: none; }
        `}</style>

        {reviews.map((item, i) => (
          <div
            key={i}
            style={{
              minWidth: cardWidth,
              maxWidth: cardWidth,
              flexShrink: 0,
              scrollSnapAlign: "start",
              userSelect: "none",
            }}
          >
            <ReviewCard item={item} />
          </div>
        ))}

        <div style={{ minWidth: "var(--space-4)", flexShrink: 0 }} />
      </div>
    </div>
  );
}

export function ReviewGrid() {
  return (
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: "var(--space-10)",
        padding: "0 var(--space-8)",
        scrollbarWidth: "none",    
        msOverflowStyle: "none",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        boxSizing: "border-box",
      }}
    >
      {reviews.map((item, i) => (
        <div key={i} style={{ flexShrink: 0 }}>
            <ReviewCard  item={item} />
        </div>
      ))}
    </div>
  );
}
