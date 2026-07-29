import { motion } from "framer-motion";
import { Text } from "../ui/ui";
import { RiArrowRightLine } from "react-icons/ri";

export const typographyStyles = {
  displayHero: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-5xl)",
    fontWeight: "var(--weight-light)",
    lineHeight: "var(--leading-tight)",
    letterSpacing: "var(--tracking-tight)",
  },
  displayLg: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-4xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-tight)",
    letterSpacing: "var(--tracking-tight)",
  },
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
    fontSize: "var(--text-base)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
} as const;

const divTag = {
  border: "0.1px solid rgba(255,255,255,0.18)",
  padding: "0.4rem 0.8rem",
  borderRadius: "20px",
};

const divMobileTag = {
  border: "0.1px solid rgba(255,255,255,0.18)",
  padding: "0.3rem 0.5rem",
  borderRadius: "20px",
  fontSize: "0.8rem",
};

interface HeroProps {
  headline?: string;
  subheadline?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
  badge?: string;
}

const glassCardStyle = {
  position: "absolute" as const,
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "20px",
  padding: "0.3rem 0.5rem",
  boxShadow: "0 20px 60px rgba(0,0,0,.35)",
  zIndex: 3,
};

const fruitGlassCardStyle = {
  background: "rgba(255, 255, 255, 0.10)",
  backdropFilter: "blur(25px)",
  WebkitBackdropFilter: "blur(25px)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: "5px",
  zIndex: 3,
};

const isMobile = window.innerWidth > 768;

export function Hero({
  headline = "EAT Local, EAT Healthy, EATFresh.",
}: HeroProps) {
  return (
    <section
      id="hero"
      style={{
        position: "absolute",
        inset: 0,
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
        <source src="src/assets/videos/Hero-Showreel.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
        }}
      />

      {/* ORANGE GLOW */}
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1000px",
          height: "500px",
          borderRadius: "999px",
          background:
            "radial-gradient(ellipse 100% 50% at center, rgba(251,176,59,.25) 0%, rgba(166,45,14,.18) 35%, transparent 75%)",
          filter: "blur(80px)",
          zIndex: 1,
        }}
      />

      {/* FRUIT OVERLAY */}
      <div
        className="hero-objects"
        style={{
          display: window.innerWidth > 1024 ? "flex" : "none",
          margin: "auto",
          height: "70vh",
          width: "70vw",
          position: "absolute",
          top: 200,
          right: 0,
          left: 0,
        }}
      >
        {/* FLOATING CARD 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            ...glassCardStyle,
            top: "160px",
            left: "80px",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <div
            style={{
              ...fruitGlassCardStyle,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="./src/assets/images/vegetables.png"
              alt="Vegetables"
              style={{ height: 40, width: 40, objectFit: "contain" }}
            />
          </div>

          <p
            style={{
              ...typographyStyles.body,
              color: "#f0e0d0",
              marginTop: 8,
              marginRight: 8,
              lineHeight: 1.6,
            }}
          >
            Vegetables
          </p>
        </motion.div>

        {/* FLOATING CARD 2 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            ...glassCardStyle,
            top: "180px",
            right: "120px",
            maxWidth: "280px",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <div
            style={{
              ...fruitGlassCardStyle,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="./src/assets/images/seeds.png"
              alt="Seeds"
              style={{ height: 40, width: 40, objectFit: "contain" }}
            />
          </div>

          <p
            style={{
              ...typographyStyles.body,
              color: "#f0e0d0",
              marginTop: 8,
              marginRight: 8,
              lineHeight: 1.6,
            }}
          >
            Seeds
          </p>
        </motion.div>

        {/* FLOATING CARD 3 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{
            ...glassCardStyle,
            bottom: "100px",
            right: "120px",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <div
            style={{
              ...fruitGlassCardStyle,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="./src/assets/images/proteins.png"
              alt="Proteins"
              style={{ height: 40, width: 40, objectFit: "contain" }}
            />
          </div>

          <p
            style={{
              ...typographyStyles.body,
              color: "#f0e0d0",
              marginTop: 8,
              marginRight: 8,
              lineHeight: 1.6,
            }}
          >
            Proteins
          </p>
        </motion.div>

        {/* FLOATING CARD 4 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{
            ...glassCardStyle,
            bottom: "100px",
            left: "120px",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <div
            style={{
              ...fruitGlassCardStyle,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="./src/assets/images/herbs.png"
              alt="Herbs"
              style={{ height: 40, width: 40, objectFit: "contain" }}
            />
          </div>

          <p
            style={{
              ...typographyStyles.body,
              color: "#f0e0d0",
              marginTop: 8,
              marginRight: 8,
              lineHeight: 1.6,
            }}
          >
            Herbs
          </p>
        </motion.div>

        {/* FLOATING CARD 5 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{
            ...glassCardStyle,
            top: "250px",
            left: "40%",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <div
            style={{
              ...fruitGlassCardStyle,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="./src/assets/images/fruits.png"
              alt="Fruits"
              style={{ height: 40, width: 70, objectFit: "contain" }}
            />
          </div>

          <p
            style={{
              ...typographyStyles.body,
              color: "#f0e0d0",
              marginTop: 8,
              marginRight: 8,
              lineHeight: 1.6,
            }}
          >
            Fruits
          </p>
        </motion.div>
      </div>

      {/* HERO CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0, 0, 0.2, 1],
        }}
        style={{
          position: "absolute",
          top: 120,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "850px",
        }}
      >
        <Text
          variant="bodySm"
          color="#f0e0d0"
          style={{
            letterSpacing: "1px",
            marginBottom: "1rem",
          }}
        >
          Living fresh is luxury{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="3%"
            viewBox="0 0 15 15"
            fill="none"
          >
            <path
              d="M9.15967 7.53441C8.83111 7.84884 8.48463 8.27451 8.16973 8.84538C7.8586 7.72203 7.4664 6.89849 7.06995 6.29557C8.88909 0.217788 0.0234375 0 0.0234375 0C0.0234375 0 0.282237 7.59617 4.91234 7.42175C4.90292 6.91311 4.82419 6.39881 4.71388 5.91656C4.64176 5.60214 4.55596 5.30233 4.46734 5.02561C4.1713 4.10779 3.83708 3.45632 3.83708 3.45632C4.1746 3.90981 4.47347 4.34255 4.73745 4.74937C5.64584 6.14708 6.14176 7.23413 6.37227 7.8083C6.94126 9.03064 7.45226 11.0412 7.45226 14.3268C7.45226 14.6988 7.75442 15 8.12495 15C8.49641 15 8.79811 14.6988 8.79811 14.3268C8.79811 13.2619 8.74673 12.3144 8.65386 11.4692C8.86835 10.4378 9.1922 9.70569 9.52737 9.18715C9.74751 8.76713 10.1534 8.04777 10.7002 7.31332C11.1872 6.65996 11.7877 5.99434 12.467 5.51917C12.467 5.51917 11.074 7.06112 10.984 8.57055C14.8316 8.77137 14.981 2.7181 14.981 2.7181C14.981 2.7181 7.93969 2.95852 9.15967 7.53441Z"
              fill="#3EB649"
            ></path>
          </svg>
        </Text>

        <h1
          style={{
            ...typographyStyles.displayHero,
            fontSize:
              window.innerWidth < 768 ? "2.1rem" : "clamp(4rem, 7vw, 5rem)",
            lineHeight: 1,
            marginBottom: "1.5rem",
            maxWidth: window.innerWidth < 768 ? "85%" : "900px",
          }}
        >
          <span>{headline}</span>
        </h1>

        <div
          style={{
            display: window.innerWidth < 768 ? "flex" : "none",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "0.7rem",
            gap: "1rem",
          }}
        >
          <p
            style={{
              color: "#f0e0d0",
              fontSize: "0.9rem",
              maxWidth: "320px",
              lineHeight: 1.6,
            }}
          >
            Fresh chef-crafted meals made with locally sourced ingredients and
            delivered to your door.
          </p>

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
              Get Started
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0, 0, 0.2, 1],
        }}
        style={{
          position: "absolute",
          bottom: window.innerWidth > 1024 ? 50 : 10,
          left: 10,
          zIndex: 3,
          marginTop: 10,
          marginLeft: 10,
          display: "flex",
          gap: "5px",
          flexDirection: "column",
          alignItems: "start",
          maxWidth: isMobile ? "300px" : 0,
        }}
      >
        <div
          style={{
            display: isMobile ? "flex" : "none",
            flexWrap: "wrap",
            maxWidth: "200px",
            gap: "10px",
          }}
        >
          <div
            style={{
              ...divTag,
            }}
          >
            Fresh
          </div>
          <div
            style={{
              ...divTag,
            }}
          >
            Natural
          </div>
          <div
            style={{
              ...divTag,
            }}
          >
            Healthy
          </div>
        </div>

        <h4
          style={{
            display: window.innerWidth > 1024 ? "flex" : "none",
            color: "#f0e0d0",
            marginTop: 10,
            fontSize: "1.8rem",
            fontWeight: "var(--weight-light)",
            lineHeight: 1,
            letterSpacing: "0.7px",
          }}
        >
          Fresh ingredients and incredible taste.
        </h4>

        <p
          style={{
            display: window.innerWidth > 1024 ? "flex" : "none",
            color: "rgba(255,255,255,0.38)",
            marginTop: 10,
            lineHeight: 1,
            maxWidth: "250px",
          }}
        >
          Healthy eating made effortless. Fuel your body and free your time.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0, 0, 0.2, 1],
        }}
        style={{
          position: "absolute",
          bottom: window.innerWidth > 1024 ? 50 : 20,
          zIndex: 3,
          marginTop: 10,
          marginLeft: 10,
          display: isMobile ? "none" : "flex",
        }}
      >
        <div
          style={{
            display: isMobile ? "none" : "flex",
            alignItems: "center",
            margin: "auto",
            justifyContent: "center",
            gap: "30px",
          }}
        >
          <div
            style={{
              ...divMobileTag,
            }}
          >
            Fresh
          </div>
          <div
            style={{
              ...divMobileTag,
            }}
          >
            Natural
          </div>
          <div
            style={{
              ...divMobileTag,
            }}
          >
            Healthy
          </div>
        </div>
      </motion.div>
    </section>
  );
}
