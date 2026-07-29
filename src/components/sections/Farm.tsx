import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Text } from "../ui/ui";

// ─── Rings Background ──────────────────────────────────────────────────────
interface RingSpec {
  radius: number; // % of stage size
  opacity: number;
  dashed: boolean;
}

interface GlowDot {
  angleDeg: number; // position around the ring, 0 = right, 90 = bottom
  ringRadius: number; // which ring (% of stage) it sits on
}

const rings: RingSpec[] = [
  { radius: 100, opacity: 0.45, dashed: true },
  { radius: 88, opacity: 0.28, dashed: true },
  { radius: 50, opacity: 0.35, dashed: true },
];

// Angles derived from your Figma dots (roughly top-left, right-mid, bottom-left)
const glowDots: GlowDot[] = [
  { angleDeg: 200, ringRadius: 88 },
  { angleDeg: -20, ringRadius: 88 },
  { angleDeg: 160, ringRadius: 100 },
];

function polar(angleDeg: number, radiusPct: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + Math.cos(rad) * radiusPct * 0.5}%`,
    top: `${50 + Math.sin(rad) * radiusPct * 0.5}%`,
  };
}

function RingsBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "min(90vw, 1100px)",
          aspectRatio: "1 / 1",
        }}
      >
        {rings.map((ring, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${(100 - ring.radius) / 2}%`,
              left: `${(100 - ring.radius) / 2}%`,
              width: `${ring.radius}%`,
              height: `${ring.radius}%`,
              borderRadius: "50%",
              border: `2px ${ring.dashed ? "dashed" : "solid"} #3A3A3A`,
              opacity: ring.opacity,
            }}
          />
        ))}

        {glowDots.map((dot, i) => {
          const pos = polar(dot.angleDeg, dot.ringRadius);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: pos.top,
                left: pos.left,
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#e0672c",
                boxShadow:
                  "0 0 0 6px rgba(224,103,44,0.15), 0 0 24px 6px rgba(224,103,44,0.35)",
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export function Farm() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Video grows from its inline size to fill the viewport via scale (no reflow).
  // Tune the target scale to (viewport width / video's natural px width).
  const videoScale = useTransform(scrollYProgress, [0.15, 0.65], [1, 7]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.4], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="action"
      style={{
        position: "relative",
        height: "250vh", // scroll runway for the zoom
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            variant="bodySm"
            style={{
              color: "#f0e0d0",
              border: "1px solid rgba(255,255,255,0.22)",
              padding: "0.55rem 1.3rem",
              marginBottom: "5rem",
              borderRadius: "24px",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Where The Magic Begins
          </Text>
        </div>

        <RingsBackground />

        <motion.div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            opacity: textOpacity,
          }}
        >
          <h2
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "0 0.6rem",
              margin: "auto",
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              maxWidth: "500px",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "#ffffff",
              lineHeight: 1.05,
            }}
          >
            <span>Our Farm</span> <br></br>
            <span
              style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
            >
              In
              <motion.div
                style={{
                  width: 200,
                  height: 120,
                  overflow: "hidden",
                  borderRadius: "10px",
                  scale: videoScale,
                  transformOrigin: "center center",
                  flexShrink: 0,
                  zIndex: 3,
                  position: "relative",
                }}
              >
                <video
                  src="src/assets/videos/Farm Video.mp4"
                  muted
                  loop
                  playsInline
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </motion.div>
              <span style={{ color: "#e0672c" }}>Action</span>
            </span>
          </h2>

          <p
            style={{
              maxWidth: "640px",
              margin: "1.5rem auto 0",
              color: "rgba(255,255,255,0.65)",
              fontFamily: "var(--font-body)",
              lineHeight: 1.6,
            }}
          >
            Passionate culinary chefs and skilled dietitians—blending expertise
            with heart. We bring together decades of experience, a shared love
            for nourishing others, and a deep commitment to our community.
          </p>
        </motion.div>

        {/* Dark overlay so the fullscreen video reads cleanly once it's covering the section */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            opacity: overlayOpacity,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      </div>
    </section>
  );
}

export default Farm;
