import { Text } from "../ui/ui";

interface Dot {
  top: string; // e.g. "34%"
  left: string; // e.g. "29%"
}

interface GlowLine {
  top: string;
  left: string;
  width: string; // length of the line
  angle: string; // rotation in deg, e.g. "12deg"
}

// Fixed dot positions — tweak these percentages to match your reference design
const dots: Dot[] = [
  { top: "18%", left: "29%" },
  { top: "39%", left: "72%" },
  { top: "84%", left: "32%" },
];

// Straight glow lines: each fades from a bright white point out to transparent,
// simulating light "reaching toward" another line/point
const glowLines: GlowLine[] = [
  { top: "18%", left: "29%", width: "260px", angle: "18deg" },
  { top: "39%", left: "72%", width: "220px", angle: "-35deg" },
  { top: "84%", left: "32%", width: "300px", angle: "8deg" },
];

export function Farm() {
  return (
    <section className="action">
      {/* Concentric dashed rings */}
      <div className="action-container">
        <div className="action-content">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              paddingTop: "var(--space-8)",
              zIndex: 5,
              position: "relative",
            }}
          >
            <Text
              variant="bodySm"
              style={{
                color: "#f0e0d0",
                border: "1px solid rgba(255,255,255,0.22)",
                padding: "0.55rem 1.3rem",
                borderRadius: "24px",
                fontSize: "0.95rem",
                fontWeight: 500,
              }}
            >
              Where The Process Begins
            </Text>
          </div>

          <div
            className="action-header"
            style={{
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
              opacity: 1,
              visibility: "inherit",
            }}
          ></div>
        </div>
      </div>

      {/* Glowing straight lines (rendered first, sit behind dots) */}
      {glowLines.map((line, i) => (
        <div
          key={`glow-${i}`}
          style={{
            position: "absolute",
            height: "1px",
            transformOrigin: "left center",
            background: `linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(255, 255, 255, 0.15) 40%,
    rgba(255, 255, 255, 0) 100%
  )`,
            filter: "drop-shadow(0 0 4px rgba(255, 255, 255, 0.25)",
            top: line.top,
            left: line.left,
            width: line.width,
            transform: `rotate(${line.angle})`,
          }}
        />
      ))}

      {/* Fixed, non-animated dots */}
      {dots.map((dot, i) => (
        <div
          key={`dot-${i}`}
          style={{
            position: "absolute",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#e0672c",
            boxShadow: "0 0 0 5px rgba(224, 103, 44, 0.15)",
            top: dot.top,
            left: dot.left,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </section>
  );
}
