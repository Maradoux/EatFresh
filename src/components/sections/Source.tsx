// import {Text, } from '../ui/ui'

export const typographyStyles = {
  displayMd: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-3xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-snug)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  bodyLg: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-md)",
    lineHeight: "var(--leading-relaxed)",
    color: "var(--color-text-secondary)",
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

const glassCardStyle = {
  position: "absolute" as const,
  background: "rgba(15, 15, 15, 0.55)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "24px",
  padding: "1.1rem 1.3rem",
  boxShadow: "0 20px 60px rgba(0,0,0,.35)",
  zIndex: 3,
};

interface HeroProps {
  headline?: string;
  subheadline?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
  badge?: string;
}

export function Source({
  headline = "Natural Produce. Delivered Orderly.",
}: HeroProps) {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-24) var(--space-8)",
      }}
    >
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        preload="auto"
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          zIndex: 0,
        }}
      >
        <source
          src= {isMobile
            ? "src/assets/videos/delivered-showreel-landscape.mp4"
            : "src/assets/videos/delivered-showreel-portrait.mp4"}
          type="video/mp4"
        />
      </video>

      {/* HERO CONTENT */}
      <div
        style={{
          position: "absolute",
          top: 120,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "600px",
        }}
      >
        <h3
          style={{
            ...typographyStyles.displayMd,
            fontSize:
              isMobile ? "3rem" : "clamp(2rem, 5vw, 4rem)",
            lineHeight: 1,
            marginBottom: "1.5rem",
            maxWidth: isMobile ? "80%" : "900px",
          }}
        >
          <span style={{ color: "#ffffff" }}>{headline}</span>
        </h3>
      </div>

      <div
        style={{
          ...glassCardStyle,
          position: "absolute",
          bottom: isMobile ? "20px" : "10px",
          left: 10,
          zIndex: 3,
          marginLeft: 10,
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)",
          alignItems: "start",
          maxWidth: "150px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={isMobile ? "40%" : "30%"}
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M9.15967 7.53441C8.83111 7.84884 8.48463 8.27451 8.16973 8.84538C7.8586 7.72203 7.4664 6.89849 7.06995 6.29557C8.88909 0.217788 0.0234375 0 0.0234375 0C0.0234375 0 0.282237 7.59617 4.91234 7.42175C4.90292 6.91311 4.82419 6.39881 4.71388 5.91656C4.64176 5.60214 4.55596 5.30233 4.46734 5.02561C4.1713 4.10779 3.83708 3.45632 3.83708 3.45632C4.1746 3.90981 4.47347 4.34255 4.73745 4.74937C5.64584 6.14708 6.14176 7.23413 6.37227 7.8083C6.94126 9.03064 7.45226 11.0412 7.45226 14.3268C7.45226 14.6988 7.75442 15 8.12495 15C8.49641 15 8.79811 14.6988 8.79811 14.3268C8.79811 13.2619 8.74673 12.3144 8.65386 11.4692C8.86835 10.4378 9.1922 9.70569 9.52737 9.18715C9.74751 8.76713 10.1534 8.04777 10.7002 7.31332C11.1872 6.65996 11.7877 5.99434 12.467 5.51917C12.467 5.51917 11.074 7.06112 10.984 8.57055C14.8316 8.77137 14.981 2.7181 14.981 2.7181C14.981 2.7181 7.93969 2.95852 9.15967 7.53441Z"
              fill="#3EB649"
            ></path>
          </svg>
        </div>

        <p
          style={{
            display: "flex",
            color: "#ffffff",
            fontSize: "1rem",
            lineHeight: 0.9,
          }}
        >
          Fresh, Naturally stored.
        </p>

        <p
          style={{
            display: "flex",
            color: "#f0e0d060",
            fontSize: "0.8rem",
            lineHeight: 1,
          }}
        >
          Streamlined deliveries that accommodate YOUR lifestyle.
        </p>
      </div>
    </section>
  );
}
