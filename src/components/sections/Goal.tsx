import { useState } from "react";
import { motion } from "framer-motion";
import { Text, RangeSlider } from "../ui/ui";
import { GiMuscleUp, GiHeartOrgan, GiRun } from "react-icons/gi";

const glassCardStyle = {
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  borderRadius: "50px",
  padding: "0.3rem 0.5rem",
  boxShadow: "0 20px 60px rgba(0,0,0,.35)",
  zIndex: 3,
};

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

interface GoalOption {
  label: string;
  calories: number;
  icon?: React.ReactNode;
  text: string;
  food: {
    label: string;
    text: string;
    value: string;
  }[];
}

const isMobile = window.innerWidth < 768;

interface HeroProps {
  headline?: string;
  subheadline?: string;
}

export function Goal({
  headline = "Organize Your Goals",
  subheadline = "High quality meals for ANY lifestyle",
}: HeroProps) {
  const [calories, setCalories] = useState(1600);

  const breakfast = Math.round((calories * 0.3) / 4);
  const lunch = Math.round((calories * 0.5) / 4);
  const dinner = Math.round((calories * 0.2) / 9);

  const goalOptions: GoalOption[] = [
    {
      label: "Gain Muscle",
      calories: 2400,
      icon: <GiMuscleUp size={20} />,
      text: "Muscle Up and Be Fit",
      food: [
        { label: "Breakfast", text: "", value: `${breakfast}g` },
        { label: "Lunch", text: "", value: `${lunch}g` },
        { label: "Dinner", text: "", value: `${dinner}g` },
      ],
    },
    {
      label: "Absolute lifeline",
      calories: 1800,
      icon: <GiHeartOrgan size={20} />,
      text: "Healthy and Fresh Living",
      food: [
        { label: "Breakfast", text: "", value: `${breakfast}g` },
        { label: "Lunch", text: "", value: `${lunch}g` },
        { label: "Dinner", text: "", value: `${dinner}g` },
      ],
    },
    {
      label: "Atheltic Performance",
      calories: 2200,
      icon: <GiRun size={20} />,
      text: "Increase Mobility and Speed",
      food: [
        { label: "Breakfast", text: "", value: `${breakfast}g` },
        { label: "Lunch", text: "", value: `${lunch}g` },
        { label: "Dinner", text: "", value: `${dinner}g` },
      ],
    },
  ];

  const [activeGoal, setActiveGoal] = useState<GoalOption>(goalOptions[0]);

  const pct = Math.round(((calories - 1000) / (3500 - 1200)) * 100);
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const dashFill = (pct / 100) * circumference;

  function handleGoal(g: GoalOption) {
    setActiveGoal(g);
    setCalories(g.calories);
  }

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
      {/* ORANGE GLOW */}
      <div
        style={{
          position: "absolute",
          top: "200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "400px",
          height: "500px",
          borderRadius: "999px",
          background:
            "radial-gradient(ellipse 100% 50% at center, rgba(251,176,59,.75) 0%, rgba(166,45,14,.18) 35%, transparent 75%)",
          filter: "blur(80px)",
          zIndex: 1,
        }}
      />

      {/* GOAL CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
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
        <h3
          style={{
            ...typographyStyles.displayMd,
            display: isMobile ? "none" : "block",
            fontSize: isMobile ? "3rem" : "clamp(2rem, 5vw, 4rem)",
            lineHeight: 1,
            marginBottom: "1rem",
            maxWidth: isMobile ? "75%" : "600px",
          }}
        >
          {headline}
        </h3>

        <div
          style={{
            display: isMobile ? "none" : "block",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "1rem",
            gap: "1rem",
          }}
        >
          <p
            style={{
              color: "#f0e0d0",
              fontSize: "0.7rem",
              maxWidth: "320px",
              lineHeight: 1.6,
            }}
          >
            {subheadline}
          </p>
        </div>
      </motion.div>

      {/* Tranparent div  */}
      <div
        style={{
          display: isMobile ? "flex" : "none",
          alignItems: "center",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {goalOptions.map((g) => (
          <div
            key={g.label}
            style={{
              ...glassCardStyle,
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              padding: "0.7rem 1.3rem",
              width: isMobile ? "40vw" : "500px",
            }}
          >
            <div
              style={{
                ...glassCardStyle,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.7rem 1.3rem",
                width: isMobile ? "40vw" : "500px",
              }}
            >
              <div
                style={{
                  display: isMobile ? "flex" : "none",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "var(--space-2)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                }}
              >
                {g.icon}
                {g.label}
              </div>

              {/* SVG Donut */}
              <div
                style={{
                  position: "relative",
                  width: "90px",
                  height: "90px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg
                  viewBox="0 0 100 100"
                  style={{
                    width: "100%",
                    height: "100%",
                    transform: "rotate(-90deg)",
                  }}
                >
                  {/* Background Ring */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                  />

                  {/* Progress Ring */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${dashFill} ${circumference}`}
                    animate={{
                      strokeDasharray: `${dashFill} ${circumference}`,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0, 0, 0.2, 1],
                    }}
                  />
                </svg>

                {/* Center Content */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    pointerEvents: "none",
                  }}
                >
                  <Text
                    variant="bodySm"
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      lineHeight: 1,
                      color: "var(--color-primary)",
                    }}
                  >
                    {pct}%
                  </Text>

                  <Text
                    variant="caption"
                    style={{
                      fontSize: "0.55rem",
                      marginTop: "2px",
                    }}
                  >
                    Goal
                  </Text>
                </div>
              </div>

              <div
                onClick={() => handleGoal(g)}
                style={{
                  display: isMobile ? "flex" : "none",
                  gap: "var(--space-2)",
                  alignItems: "center",
                  border: "1px solid #ffffff50",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  borderRadius: "3rem",
                  padding: "0.5rem 0.7rem",
                }}
              >
                {g.text}
              </div>
            </div>

            <div>
              <RangeSlider
                min={1200}
                max={3500}
                step={50}
                value={calories}
                onChange={setCalories}
                label="Calories per day"
                showValue
              />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: "var(--space-3)",
                  marginTop: "var(--space-6)",
                }}
              >
                {activeGoal.food.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      background: "var(--color-surface-overlay)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-xl)",
                      padding: "var(--space-4)",
                      textAlign: "center",
                    }}
                  >
                    <Text
                      variant="h2"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {m.value}
                    </Text>
                    <Text
                      variant="caption"
                      style={{ marginTop: "var(--space-1)" }}
                    >
                      {m.label}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.8,
          ease: [0, 0, 0.2, 1],
        }}
        style={{
          position: "absolute",
          display: isMobile ? "flex" : "none",
          bottom: isMobile ? "20px" : "10px",
          left: 10,
          zIndex: 3,
          marginLeft: 10,
          flexDirection: "column",
          gap: "var(--space-2)",
          alignItems: "start",
          maxWidth: "200px",
        }}
      >
        <p
          style={{
            display: "flex",
            color: "#ffffff",
            fontSize: "3rem",
            lineHeight: 0.9,
          }}
        >
          Organize Your Goals
        </p>

        <p
          style={{
            display: "flex",
            color: "#f0e0d060",
            fontSize: "0.8rem",
            lineHeight: 1,
          }}
        >
          High quality meals for ANY lifestyle
        </p>
      </motion.div>
    </section>
  );
}
