"use client";

/**
 * ============================================================
 *  EATFRESH DESIGN SYSTEM — ui.tsx
 *  Dark Luxury Food Delivery Platform
 *
 *  Complete Source of Truth for:
 *  - CSS Design Tokens (Dark Luxury Theme)
 *  - Typography System  (Fredoka + Alegreya Sans)
 *  - Color Palette      (#a62d0e · #f6caa6 · #fbb03b · #8c0902)
 *  - Interactive Elements (Buttons, Inputs, Sliders)
 *  - Card Components    (Menu, Feature, Testimonial, Stat)
 *  - Navigation         (Navbar)
 *  - Section Scaffolding (Hero, Stats Bar, Goal Planner)
 *  - Loading States     (Skeletons, Spinner)
 *  - Feedback           (Toast, Alert)
 *  - Utility            (Container, Section, Divider, Tag, Badge)
 *  - Motion             (GSAP-ready, framer-motion variants)
 *  - 3D Placeholders    (Canvas slots for Three.js / R3F)
 */

import {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
  type ReactNode,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// 0. THEME CONTEXT
// ─────────────────────────────────────────────────────────────────────────────

interface ThemeContextType {
  isDark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // EatFresh is dark-first; light mode is an opt-in alternate
  const [isDark, setIsDark] = useState(true);
  const toggle = () => setIsDark((p) => !p);

  return (
    <ThemeContext.Provider value={{ isDark, toggle }}>
      <div className={isDark ? "dark" : ""} style={{ minHeight: "100vh" }}>
        <style>{isDark ? DARK_VARS : LIGHT_VARS}</style>
        <style>{BASE_STYLES}</style>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. CSS DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * DARK LUXURY — primary theme for EatFresh.
 * Anchored to brand palette: #a62d0e · #f6caa6 · #fbb03b · #8c0902
 */
const DARK_VARS = `
  :root {
    /* ── Brand ─────────────────────────────── */
    --color-primary:        #a62d0e;   /* Burnt orange — fire, warmth, appetite */
    --color-primary-hover:  #8c0902;   /* Deep crimson — depth on hover */
    --color-primary-soft:   #1f0a04;   /* Dark tint for soft backgrounds */

    --color-accent:         #fbb03b;   /* Amber gold — luxury, warmth, highlight */
    --color-accent-hover:   #e09a20;   /* Richer gold hover */
    --color-accent-soft:    #1a1000;   /* Dark amber tint */

    --color-peach:          #f6caa6;   /* Warm peach — text, muted headings */
    --color-deep:           #8c0902;   /* Deep crimson — darkest brand anchor */

    /* ── Dark Surfaces ──────────────────────── */
    --color-bg:             #080200;   /* Near-black warm base */
    --color-surface:        #0f0500;   /* Cards, panels */
    --color-surface-raised: #160800;   /* Elevated modals, dropdowns */
    --color-surface-overlay:#1c0a00;   /* Hover surface, input bg */

    /* ── Borders ────────────────────────────── */
    --color-border:         #2a1200;   /* Default border */
    --color-border-strong:  #3d1a00;   /* Emphasized border */
    --color-border-gold:    rgba(251,176,59,0.18);  /* Accent border */

    /* ── Text ───────────────────────────────── */
    --color-text:           #f0e0d0;   /* Primary text — warm off-white */
    --color-text-secondary: #b09080;   /* Muted body text */
    --color-muted:          #6b4030;   /* Placeholders, captions */

    /* ── Semantic ───────────────────────────── */
    --color-success:        #4caf82;
    --color-success-soft:   #071a0f;
    --color-warning:        #fbb03b;
    --color-warning-soft:   #1a1000;
    --color-error:          #e05a50;
    --color-error-soft:     #1a0808;
    --color-info:           #5aaae8;
    --color-info-soft:      #060f1a;

    /* ── Shadows ────────────────────────────── */
    --shadow-sm:    0 1px 3px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.4);
    --shadow-md:    0 4px 12px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.4);
    --shadow-lg:    0 12px 32px rgba(0,0,0,0.7), 0 4px 8px rgba(0,0,0,0.5);
    --shadow-xl:    0 24px 56px rgba(0,0,0,0.85), 0 8px 16px rgba(0,0,0,0.6);
    --shadow-glow:  0 0 0 3px rgba(166,45,14,0.35);
    --shadow-gold:  0 0 0 3px rgba(251,176,59,0.30);
    --shadow-focus: 0 0 0 3px rgba(166,45,14,0.40);

    /* ── Gradients ──────────────────────────── */
    --gradient-primary: linear-gradient(135deg, #a62d0e 0%, #8c0902 100%);
    --gradient-gold:    linear-gradient(135deg, #fbb03b 0%, #e09a20 100%);
    --gradient-surface: linear-gradient(180deg, #160800 0%, #080200 100%);
    --gradient-glow:    radial-gradient(ellipse 60% 50% at 50% 0%, rgba(166,45,14,0.20) 0%, transparent 70%);
    --gradient-hero:    radial-gradient(ellipse 70% 60% at 70% 50%, rgba(166,45,14,0.16) 0%, transparent 70%);
    --gradient-footer:  radial-gradient(ellipse 70% 60% at 70% 50%, rgba(166,45,14,0.16) 0%, transparent 70%);
  }
`;

/**
 * LIGHT MODE — warm parchment alternate for EatFresh.
 */
const LIGHT_VARS = `
  :root {
    --color-primary:        #a62d0e;
    --color-primary-hover:  #8c0902;
    --color-primary-soft:   #fdebd4;

    --color-accent:         #fbb03b;
    --color-accent-hover:   #e09a20;
    --color-accent-soft:    #fff3d6;

    --color-peach:          #c47040;
    --color-deep:           #8c0902;

    --color-bg:             #fff8f0;
    --color-surface:        #ffffff;
    --color-surface-raised: #fefefe;
    --color-surface-overlay:#fdf5eb;

    --color-border:         #f0d6c0;
    --color-border-strong:  #ddb890;
    --color-border-gold:    rgba(251,176,59,0.30);

    --color-text:           #2a0a00;
    --color-text-secondary: #6b3a28;
    --color-muted:          #a07050;

    --color-success:        #2d7a4f;
    --color-success-soft:   #eaf4ef;
    --color-warning:        #b87a1a;
    --color-warning-soft:   #fef4e0;
    --color-error:          #c0392b;
    --color-error-soft:     #fdecea;
    --color-info:           #1a5fa0;
    --color-info-soft:      #e8f0fa;

    --shadow-sm:    0 1px 3px rgba(42,10,0,0.06), 0 1px 2px rgba(42,10,0,0.04);
    --shadow-md:    0 4px 12px rgba(42,10,0,0.08), 0 2px 4px rgba(42,10,0,0.05);
    --shadow-lg:    0 12px 32px rgba(42,10,0,0.12), 0 4px 8px rgba(42,10,0,0.06);
    --shadow-xl:    0 24px 56px rgba(42,10,0,0.18), 0 8px 16px rgba(42,10,0,0.08);
    --shadow-glow:  0 0 0 3px rgba(166,45,14,0.22);
    --shadow-gold:  0 0 0 3px rgba(251,176,59,0.28);
    --shadow-focus: 0 0 0 3px rgba(166,45,14,0.28);

    --gradient-primary: linear-gradient(135deg, #a62d0e 0%, #8c0902 100%);
    --gradient-gold:    linear-gradient(135deg, #fbb03b 0%, #e09a20 100%);
    --gradient-surface: linear-gradient(180deg, #fff8f0 0%, #fdebd4 100%);
    --gradient-glow:    radial-gradient(ellipse 60% 50% at 50% 0%, rgba(166,45,14,0.10) 0%, transparent 70%);
    --gradient-hero:    radial-gradient(ellipse 70% 60% at 70% 50%, rgba(166,45,14,0.10) 0%, transparent 70%);
  }
`;

const BASE_STYLES = `
  :root {
    /* ── Typography ──────────────────────────────── */
    --font-display: 'Fredoka', 'Helvetica Neue', sans-serif;   /* Headers — playful luxury */
    --font-body:    'Alegreya Sans', 'Georgia', serif;          /* Body — editorial warmth */
    --font-mono:    'JetBrains Mono', 'Courier New', monospace;

    /* Scale */
    --text-xs:   12px;
    --text-sm:   14px;
    --text-base: 16px;
    --text-md:   18px;
    --text-lg:   20px;
    --text-xl:   24px;
    --text-2xl:  32px;
    --text-3xl:  40px;
    --text-4xl:  52px;
    --text-5xl:  72px;

    /* Weights */
    --weight-regular: 400;
    --weight-medium:  500;
    --weight-semibold:600;
    --weight-bold:    700;

    /* Line heights */
    --leading-tight:   1.1;
    --leading-snug:    1.3;
    --leading-normal:  1.55;
    --leading-relaxed: 1.75;

    /* Letter spacing */
    --tracking-tight:   -0.02em;
    --tracking-normal:  0em;
    --tracking-wide:    0.06em;
    --tracking-widest:  0.14em;

    /* ── Spacing (8pt grid) ──────────────────────── */
    --space-1:  4px;
    --space-2:  8px;
    --space-3:  12px;
    --space-4:  16px;
    --space-5:  20px;
    --space-6:  24px;
    --space-8:  32px;
    --space-10: 40px;
    --space-12: 48px;
    --space-16: 64px;
    --space-20: 80px;
    --space-24: 96px;
    --space-32: 128px;

    /* ── Border Radius ───────────────────────────── */
    --radius-sm:   4px;
    --radius-md:   8px;
    --radius-lg:   12px;
    --radius-xl:   16px;
    --radius-2xl:  24px;
    --radius-full: 9999px;

    /* ── Motion ──────────────────────────────────── */
    --duration-fast:   150ms;
    --duration-normal: 250ms;
    --duration-slow:   400ms;
    --duration-page:   600ms;
    --ease-standard:   cubic-bezier(0.4, 0, 0.2, 1);
    --ease-decelerate: cubic-bezier(0, 0, 0.2, 1);
    --ease-accelerate: cubic-bezier(0.4, 0, 1, 1);
    --ease-spring:     cubic-bezier(0.34, 1.56, 0.64, 1);

    /* ── Grid ────────────────────────────────────── */
    --container-sm:  640px;
    --container-md:  768px;
    --container-lg:  1024px;
    --container-xl:  1280px;
    --container-2xl: 1440px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
  }

  body {
    font-family: var(--font-body);
    font-size: var(--text-base);
    font-weight: var(--weight-regular);
    line-height: var(--leading-normal);
    color: var(--color-text);
    background: var(--color-bg);
    transition:
      background var(--duration-slow) var(--ease-standard),
      color var(--duration-slow) var(--ease-standard);
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: var(--color-border-strong);
    border-radius: var(--radius-full);
  }

  /* Focus ring */
  :focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }

  /* Selection */
  ::selection {
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }

  a {
    color: var(--color-accent);
    text-decoration: none;
    transition: color var(--duration-fast) var(--ease-standard);
  }
  a:hover { color: var(--color-peach); }

  img { display: block; max-width: 100%; }

  /* ── Keyframes ────────────────────────────────── */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.94); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes shimmer {
    0%   { background-position: -600px 0; }
    100% { background-position:  600px 0; }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.45; }
  }
  @keyframes bowlFloat {
    0%, 100% { transform: translateY(0px) rotate(-2deg); }
    50%       { transform: translateY(-18px) rotate(2deg); }
  }
  @keyframes ingredientPop {
    from { transform: scale(0) rotate(-15deg); opacity: 0; }
    to   { transform: scale(1) rotate(0deg);  opacity: 1; }
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 24px rgba(166,45,14,0.30); }
    50%       { box-shadow: 0 0 48px rgba(166,45,14,0.55); }
  }
`;

// ─────────────────────────────────────────────────────────────────────────────
// 2. TYPOGRAPHY COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Shared typography style map.
 * Use via the <Text> component or spread directly into inline styles.
 */
export const typographyStyles = {
  displayHero: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-5xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-tight)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  displayLg: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-4xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-tight)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  displayMd: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-3xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-snug)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  h1: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-2xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-snug)",
    color: "var(--color-peach)",
  },
  h2: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-xl)",
    fontWeight: "var(--weight-semibold)",
    lineHeight: "var(--leading-snug)",
    color: "var(--color-peach)",
  },
  h3: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-lg)",
    fontWeight: "var(--weight-medium)",
    lineHeight: "var(--leading-normal)",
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
  label: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-xs)",
    fontWeight: "var(--weight-bold)",
    letterSpacing: "var(--tracking-widest)",
    textTransform: "uppercase" as const,
    color: "var(--color-accent)",
  },
  overline: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-xs)",
    fontWeight: "var(--weight-bold)",
    letterSpacing: "var(--tracking-widest)",
    textTransform: "uppercase" as const,
    color: "var(--color-accent)",
  },
  mono: {
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-sm)",
    color: "var(--color-text-secondary)",
  },
  caption: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-xs)",
    color: "var(--color-muted)",
    lineHeight: "var(--leading-normal)",
  },
} as const;

type TypographyVariant = keyof typeof typographyStyles;

interface TextProps {
  variant?: TypographyVariant;
  color?: string;
  style?: React.CSSProperties;
  className?: string;
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

export function Text({
  variant = "body",
  color,
  style,
  className,
  children,
  as: Tag = "p",
}: TextProps) {
  return (
    <Tag
      style={{
        ...typographyStyles[variant],
        ...(color ? { color: `var(--color-${color})` } : {}),
        ...style,
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/**
 * Brand gradient heading — burnt orange → amber gold.
 * Used for section titles, hero emphasis words, and key callouts.
 */
export function GradientHeading({
  children,
  style,
}: {
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <h2
      style={{
        ...typographyStyles.displayMd,
        background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

/**
 * Eyebrow label above section headings.
 * Renders in accent gold with wide tracking.
 */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p style={{ ...typographyStyles.overline, marginBottom: "var(--space-3)" }}>
      {children}
    </p>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. BUTTON COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

type ButtonVariant = "primary" | "secondary" | "gold" | "ghost" | "danger" | "outline";
type ButtonSize    = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  ButtonVariant;
  size?:     ButtonSize;
  icon?:     ReactNode;
  iconRight?: ReactNode;
  loading?:  boolean;
  fullWidth?: boolean;
  children?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  disabled,
  loading,
  fullWidth,
  onClick,
  children,
  style,
  className,
  ...rest
}: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const base: React.CSSProperties = {
    display:        "inline-flex",
    alignItems:     "center",
    justifyContent: "center",
    gap:            "var(--space-2)",
    borderRadius:   "var(--radius-full)",
    fontFamily:     "var(--font-display)",
    fontWeight:     "var(--weight-semibold)",
    letterSpacing:  "var(--tracking-wide)",
    cursor:         disabled || loading ? "not-allowed" : "pointer",
    border:         "2px solid transparent",
    transition:     `all var(--duration-normal) var(--ease-standard)`,
    whiteSpace:     "nowrap",
    userSelect:     "none",
    position:       "relative",
    overflow:       "hidden",
    width:          fullWidth ? "100%" : "auto",
    opacity:        disabled  ? 0.45 : 1,
    transform:      pressed && !disabled ? "scale(0.96) translateY(1px)" : hovered && !disabled ? "translateY(-2px)" : "scale(1)",
  };

  const sizes: Record<ButtonSize, React.CSSProperties> = {
    sm: { padding: "var(--space-2) var(--space-5)",  fontSize: "var(--text-sm)" },
    md: { padding: "var(--space-3) var(--space-6)",  fontSize: "var(--text-base)" },
    lg: { padding: "var(--space-4) var(--space-8)",  fontSize: "var(--text-md)" },
  };

  const shadows: Record<ButtonVariant, React.CSSProperties> = {
    primary:   { boxShadow: hovered ? "0 8px 24px rgba(166,45,14,0.40)" : "var(--shadow-sm)" },
    secondary: { boxShadow: hovered ? "var(--shadow-md)" : "var(--shadow-sm)" },
    gold:      { boxShadow: hovered ? "0 8px 24px rgba(251,176,59,0.40)" : "var(--shadow-sm)" },
    ghost:     { boxShadow: "none" },
    danger:    { boxShadow: hovered ? "0 8px 24px rgba(224,90,80,0.40)" : "var(--shadow-sm)" },
    outline:   { boxShadow: "none" },
  };

  const variants: Record<ButtonVariant, React.CSSProperties> = {
    primary:   { background: "var(--gradient-primary)",   color: "#ffffff", borderColor: "var(--color-primary)" },
    secondary: { background: "var(--color-surface)",       color: "var(--color-peach)", borderColor: "var(--color-border-strong)" },
    gold:      { background: "var(--gradient-gold)",       color: "#1a0800", borderColor: "var(--color-accent)" },
    ghost:     { background: "transparent",                color: "var(--color-peach)",   borderColor: "transparent" },
    danger:    { background: "var(--color-error)",         color: "#ffffff", borderColor: "var(--color-error)" },
    outline:   { background: "transparent",                color: "var(--color-peach)",   borderColor: "var(--color-border-gold)" },
  };

  return (
    <button
      disabled={disabled || loading}
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => { setPressed(false); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      className={className}
      style={{ ...base, ...sizes[size], ...variants[variant], ...shadows[variant], ...style }}
      {...rest}
    >
      {loading ? <Spinner size={16} color="currentColor" /> : icon}
      {children && <span>{children}</span>}
      {!loading && iconRight}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. INPUT COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?:    string;
  hint?:     string;
  error?:    string;
  success?:  string;
  icon?:     ReactNode;
}

export function Input({
  label,
  hint,
  error,
  success,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled,
  icon,
  required,
  id,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  const state = error ? "error" : success ? "success" : focused ? "focused" : "idle";

  const borderColors = {
    idle:    "var(--color-border)",
    focused: "var(--color-primary)",
    error:   "var(--color-error)",
    success: "var(--color-success)",
  };

  const shadowMap = {
    idle:    "none",
    focused: "var(--shadow-focus)",
    error:   "0 0 0 3px rgba(224,90,80,0.20)",
    success: "0 0 0 3px rgba(76,175,130,0.20)",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{ ...typographyStyles.label, color: "var(--color-text-secondary)" }}
        >
          {label}
          {required && <span style={{ color: "var(--color-error)", marginLeft: 3 }}>*</span>}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: "var(--space-4)",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--color-muted)",
              pointerEvents: "none",
            }}
          >
            {icon}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width:        "100%",
            padding:      icon ? "var(--space-3) var(--space-4) var(--space-3) var(--space-10)" : "var(--space-3) var(--space-4)",
            fontFamily:   "var(--font-body)",
            fontSize:     "var(--text-base)",
            color:        "var(--color-text)",
            background:   "var(--color-surface-overlay)",
            border:       `1.5px solid ${borderColors[state]}`,
            borderRadius: "var(--radius-lg)",
            boxShadow:    shadowMap[state],
            outline:      "none",
            transition:   `border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)`,
            opacity:      disabled ? 0.5 : 1,
            cursor:       disabled ? "not-allowed" : "text",
          }}
          {...rest}
        />
      </div>
      {(hint || error || success) && (
        <span
          style={{
            ...typographyStyles.caption,
            color: error ? "var(--color-error)" : success ? "var(--color-success)" : "var(--color-muted)",
          }}
        >
          {error || success || hint}
        </span>
      )}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?:   string;
  hint?:    string;
  error?:   string;
  rows?:    number;
}

export function Textarea({
  label, hint, error, placeholder, value, onChange, rows = 4, required, id, ...rest
}: TextareaProps) {
  const [focused, setFocused] = useState(false);
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      {label && (
        <label htmlFor={inputId} style={{ ...typographyStyles.label, color: "var(--color-text-secondary)" }}>
          {label}
          {required && <span style={{ color: "var(--color-error)", marginLeft: 3 }}>*</span>}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width:        "100%",
          padding:      "var(--space-3) var(--space-4)",
          fontFamily:   "var(--font-body)",
          fontSize:     "var(--text-base)",
          color:        "var(--color-text)",
          background:   "var(--color-surface-overlay)",
          border:       `1.5px solid ${focused ? "var(--color-primary)" : error ? "var(--color-error)" : "var(--color-border)"}`,
          borderRadius: "var(--radius-lg)",
          boxShadow:    focused ? "var(--shadow-focus)" : "none",
          outline:      "none",
          resize:       "vertical",
          lineHeight:   "var(--leading-relaxed)",
          transition:   `border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)`,
        }}
        {...rest}
      />
      {(hint || error) && (
        <span style={{ ...typographyStyles.caption, color: error ? "var(--color-error)" : "var(--color-muted)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}

/**
 * Branded range slider — used by GoalPlannerSection.
 */
export function RangeSlider({
  min = 0, max = 100, step = 1, value, onChange, label, showValue = true,
}: {
  min?: number; max?: number; step?: number;
  value: number; onChange: (v: number) => void;
  label?: string; showValue?: boolean;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  const trackBg = `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${pct}%, var(--color-border) ${pct}%, var(--color-border) 100%)`;

  return (
    <div style={{ width: "100%" }}>
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-3)" }}>
          {label && <Text variant="label">{label}</Text>}
          {showValue && (
            <Text variant="h3" style={{ color: "var(--color-primary)" }}>
              {value.toLocaleString()}
            </Text>
          )}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width:       "100%",
          height:      "6px",
          appearance:  "none",
          background:  trackBg,
          borderRadius: "var(--radius-full)",
          outline:     "none",
          cursor:      "pointer",
        }}
      />
      <style>{`
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px; height: 22px;
          border-radius: 50%;
          background: var(--color-primary);
          border: 3px solid var(--color-bg);
          box-shadow: 0 2px 8px rgba(166,45,14,0.50);
          cursor: pointer;
          transition: transform 150ms ease;
        }
        input[type=range]::-webkit-slider-thumb:hover {
          transform: scale(1.25);
        }
      `}</style>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-2)" }}>
        <Text variant="caption">{min.toLocaleString()}</Text>
        <Text variant="caption">{max.toLocaleString()}</Text>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. TAG / BADGE COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

type TagColor = "neutral" | "gold" | "success" | "warning" | "error" | "info";

interface TagProps {
  label:   string;
  color?:  TagColor;
  size?:   "sm" | "md";
}

export function Tag({ label, color = "neutral", size = "sm" }: TagProps) {
  const palettes: Record<TagColor, { bg: string; text: string; border: string }> = {
    neutral: { bg: "var(--color-primary-soft)",  text: "var(--color-peach)",   border: "var(--color-border)" },
    gold:    { bg: "var(--color-accent-soft)",    text: "var(--color-accent)",  border: "var(--color-border-gold)" },
    success: { bg: "var(--color-success-soft)",   text: "var(--color-success)", border: "transparent" },
    warning: { bg: "var(--color-warning-soft)",   text: "var(--color-warning)", border: "transparent" },
    error:   { bg: "var(--color-error-soft)",     text: "var(--color-error)",   border: "transparent" },
    info:    { bg: "var(--color-info-soft)",      text: "var(--color-info)",    border: "transparent" },
  };

  const { bg, text, border } = palettes[color];

  return (
    <span
      style={{
        display:      "inline-flex",
        alignItems:   "center",
        padding:      size === "sm" ? "3px 12px" : "5px 16px",
        borderRadius: "var(--radius-full)",
        background:   bg,
        color:        text,
        border:       `1px solid ${border}`,
        fontSize:     size === "sm" ? "var(--text-xs)" : "var(--text-sm)",
        fontFamily:   "var(--font-body)",
        fontWeight:   "var(--weight-bold)",
        letterSpacing:"var(--tracking-wide)",
        textTransform:"uppercase",
        whiteSpace:   "nowrap",
      }}
    >
      {label}
    </span>
  );
}

export function StatusBadge({ status }: { status: "active" | "inactive" | "pending" | "info" }) {
  const map: Record<string, [TagColor, string]> = {
    active:   ["success", "Active"],
    inactive: ["error",   "Inactive"],
    pending:  ["warning", "Pending"],
    info:     ["info",    "Info"],
  };
  const [color, label] = map[status] || ["neutral", status];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)" }}>
      <span style={{
        width: 7, height: 7, borderRadius: "var(--radius-full)",
        background: `var(--color-${color})`, display: "block",
        animation: status === "active" ? "pulse 2s ease-in-out infinite" : "none",
      }} />
      <Tag label={label} color={color as TagColor} />
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. CARD COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

type CardPadding = "none" | "sm" | "md" | "lg" | "xl";

interface CardProps {
  children:  ReactNode;
  elevated?: boolean;
  hover?:    boolean;
  padding?:  CardPadding;
  style?:    React.CSSProperties;
  onClick?:  () => void;
  glow?:     boolean; // amber gold glow variant
}

export function Card({ children, elevated, hover = true, padding = "lg", style, onClick, glow }: CardProps) {
  const [hovered, setHovered] = useState(false);

  const paddingMap: Record<CardPadding, string> = {
    none: "0",
    sm:   "var(--space-4)",
    md:   "var(--space-6)",
    lg:   "var(--space-8)",
    xl:   "var(--space-10)",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        background:   "var(--color-surface)",
        border:       `1px solid ${hovered && hover ? "var(--color-border-strong)" : glow ? "var(--color-border-gold)" : "var(--color-border)"}`,
        borderRadius: "var(--radius-2xl)",
        padding:      paddingMap[padding],
        boxShadow:    hovered && hover
          ? glow
            ? "0 16px 40px rgba(251,176,59,0.15), var(--shadow-lg)"
            : "var(--shadow-lg)"
          : elevated
            ? "var(--shadow-md)"
            : "var(--shadow-sm)",
        transition:   `all var(--duration-normal) var(--ease-standard)`,
        cursor:       onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Menu item card — 16:9 food image area + metadata + add button.
 * The emoji/image area is a slot for your Three.js Canvas or <img>.
 */
interface MenuCardProps {
  emoji?:       string;        // placeholder until 3D model is ready
  imageSrc?:    string;
  tag:          string;
  title:        string;
  description:  string;
  price:        string;
  calories?:    number;
  onAdd?:       () => void;
}

export function MenuCard({ emoji, imageSrc, tag, title, description, price, calories, onAdd }: MenuCardProps) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    setAdded(true);
    onAdd?.();
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Card hover padding="none" style={{ overflow: "hidden" }}>
      {/* ── Image / Canvas slot ─────────────────── */}
      {/* Replace this div with <Canvas> from @react-three/fiber */}
      <div
        style={{
          height:      "160px",
          display:     "flex",
          alignItems:  "center",
          justifyContent: "center",
          fontSize:    "64px",
          background:  "linear-gradient(135deg, var(--color-surface-overlay) 0%, var(--color-primary-soft) 100%)",
          borderBottom: "1px solid var(--color-border)",
          transition:  `background var(--duration-normal) var(--ease-standard)`,
        }}
      >
        {imageSrc ? (
          <img src={imageSrc} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          emoji
        )}
      </div>

      {/* ── Body ────────────────────────────────── */}
      <div style={{ padding: "var(--space-5)" }}>
        <Tag label={tag} color="neutral" />
        <Text variant="h3" style={{ margin: "var(--space-3) 0 var(--space-2)" }}>
          {title}
        </Text>
        <Text variant="bodySm" style={{ marginBottom: "var(--space-4)", minHeight: "3.5em" }}>
          {description}
        </Text>

        {/* Footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <Text variant="h2" style={{ color: "var(--color-accent)" }}>{price}</Text>
            {calories && <Text variant="caption">{calories} kcal</Text>}
          </div>
          <motion.button
            whileTap={{ scale: 0.88, rotate: 90 }}
            whileHover={{ scale: 1.15 }}
            onClick={handleAdd}
            aria-label={`Add ${title} to order`}
            style={{
              width:        "38px",
              height:       "38px",
              borderRadius: "var(--radius-full)",
              background:   added ? "var(--gradient-gold)" : "var(--gradient-primary)",
              color:        added ? "#1a0800" : "#ffffff",
              fontSize:     "20px",
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
              border:       "none",
              cursor:       "pointer",
              transition:   `background var(--duration-normal) var(--ease-standard)`,
            }}
          >
            {added ? "✓" : "+"}
          </motion.button>
        </div>
      </div>
    </Card>
  );
}

/**
 * Feature card — icon + title + body copy.
 * Left-edge accent bar slides in on hover.
 */
export function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      style={{
        position:     "relative",
        background:   "var(--color-surface)",
        border:       "1px solid var(--color-border)",
        borderRadius: "var(--radius-2xl)",
        padding:      "var(--space-8)",
        overflow:     "hidden",
      }}
    >
      {/* Animated left accent — CSS :hover can replace this with framer */}
      <motion.span
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position:       "absolute",
          left:           0,
          top:            0,
          width:          "3px",
          height:         "100%",
          background:     "var(--gradient-primary)",
          borderRadius:   "var(--radius-md) 0 0 var(--radius-md)",
          transformOrigin:"bottom",
        }}
      />
      <span style={{ fontSize: "36px", display: "block", marginBottom: "var(--space-5)" }}>{icon}</span>
      <Text variant="h3" style={{ marginBottom: "var(--space-3)" }}>{title}</Text>
      <Text variant="bodySm">{description}</Text>
    </motion.div>
  );
}

/**
 * Testimonial card — star rating, quote, author info.
 */
export function TestimonialCard({
  initials, name, role, text,
}: { initials: string; name: string; role: string; text: string }) {
  return (
    <Card hover glow style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(251,176,59,0.12)" }}>
      <Text variant="caption" style={{ color: "var(--color-accent)", fontSize: "16px", letterSpacing: "4px", marginBottom: "var(--space-4)" }}>
        ★★★★★
      </Text>
      <Text variant="bodyLg" style={{ fontStyle: "italic", marginBottom: "var(--space-5)", color: "var(--color-text-secondary)" }}>
        &ldquo;{text}&rdquo;
      </Text>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        <Avatar name={initials} size="md" />
        <div>
          <Text variant="label" style={{ color: "var(--color-peach)", textTransform: "none", letterSpacing: 0, fontSize: "var(--text-sm)" }}>
            {name}
          </Text>
          <Text variant="caption">{role}</Text>
        </div>
      </div>
    </Card>
  );
}

/**
 * Stat card — large metric + label + optional delta.
 */
export function StatCard({
  value, label, delta, icon,
}: { value: string; label: string; delta?: string; icon?: ReactNode }) {
  const positive = delta && !delta.startsWith("-");
  return (
    <Card padding="md" style={{ textAlign: "center" }}>
      {icon && (
        <div style={{
          width: 48, height: 48, borderRadius: "var(--radius-xl)",
          background: "var(--color-primary-soft)", color: "var(--color-primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto var(--space-4)",
        }}>
          {icon}
        </div>
      )}
      <Text variant="displayMd" style={{ marginBottom: "var(--space-1)", color: "var(--color-accent)" }}>
        {value}
      </Text>
      <Text variant="label">{label}</Text>
      {delta && (
        <span style={{
          display: "inline-block", marginTop: "var(--space-2)",
          fontSize: "var(--text-xs)", fontWeight: "var(--weight-medium)",
          color:       positive ? "var(--color-success)" : "var(--color-error)",
          background:  positive ? "var(--color-success-soft)" : "var(--color-error-soft)",
          padding:     "2px 8px", borderRadius: "var(--radius-full)",
        }}>
          {delta}
        </span>
      )}
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. AVATAR
// ─────────────────────────────────────────────────────────────────────────────

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export function Avatar({
  src, name = "", size = "md", status,
}: { src?: string; name?: string; size?: AvatarSize; status?: "online" | "offline" }) {
  const sizes: Record<AvatarSize, number> = { xs: 28, sm: 36, md: 44, lg: 56, xl: 80, "2xl": 112 };
  const px = sizes[size];
  const initials = name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div style={{ position: "relative", display: "inline-flex", flexShrink: 0 }}>
      <div
        style={{
          width:        px,
          height:       px,
          borderRadius: "var(--radius-full)",
          background:   "var(--color-primary-soft)",
          border:       "2px solid var(--color-border-gold)",
          overflow:     "hidden",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "center",
          color:        "var(--color-accent)",
          fontFamily:   "var(--font-display)",
          fontSize:     Math.floor(px * 0.36),
          fontWeight:   "var(--weight-semibold)",
          flexShrink:   0,
        }}
      >
        {src
          ? <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : initials
        }
      </div>
      {status && (
        <span style={{
          position: "absolute", bottom: 1, right: 1,
          width: Math.max(10, px * 0.22), height: Math.max(10, px * 0.22),
          borderRadius: "var(--radius-full)",
          background:   status === "online" ? "var(--color-success)" : "var(--color-muted)",
          border:       "2px solid var(--color-bg)",
          animation:    status === "online" ? "pulse 2s ease-in-out infinite" : "none",
        }} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. LOADING STATES
// ─────────────────────────────────────────────────────────────────────────────

const skeletonShimmer: React.CSSProperties = {
  background:     "linear-gradient(90deg, var(--color-border) 25%, var(--color-surface-raised) 50%, var(--color-border) 75%)",
  backgroundSize: "600px 100%",
  animation:      "shimmer 1.6s ease-in-out infinite",
};

export function Skeleton({
  width = "100%", height = 16, borderRadius, style,
}: { width?: string | number; height?: number; borderRadius?: string; style?: React.CSSProperties }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading..."
      style={{
        width, height, borderRadius: borderRadius || "var(--radius-sm)",
        ...skeletonShimmer, ...style,
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <Card hover={false} padding="md">
      <Skeleton width="100%" height={160} borderRadius="var(--radius-xl)" style={{ marginBottom: "var(--space-4)" }} />
      <Skeleton width="70%"  height={20} style={{ marginBottom: "var(--space-2)" }} />
      <Skeleton width="90%"  height={14} style={{ marginBottom: "var(--space-2)" }} />
      <Skeleton width="50%"  height={14} style={{ marginBottom: "var(--space-4)" }} />
      <div style={{ display: "flex", gap: "var(--space-2)" }}>
        <Skeleton width={60} height={22} borderRadius="var(--radius-full)" />
        <Skeleton width={80} height={22} borderRadius="var(--radius-full)" />
      </div>
    </Card>
  );
}

export function Spinner({ size = 24, color }: { size?: number; color?: string }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color || "var(--color-primary)"} strokeWidth="2.5"
      style={{ animation: "spin 0.75s linear infinite", flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. ALERT & TOAST
// ─────────────────────────────────────────────────────────────────────────────

type AlertType = "info" | "success" | "warning" | "error";

export function Alert({
  type = "info", title, children, onClose,
}: { type?: AlertType; title?: string; children: ReactNode; onClose?: () => void }) {
  const config: Record<AlertType, { bg: string; border: string; icon: string }> = {
    info:    { bg: "var(--color-info-soft)",    border: "var(--color-info)",    icon: "ℹ" },
    success: { bg: "var(--color-success-soft)", border: "var(--color-success)", icon: "✓" },
    warning: { bg: "var(--color-warning-soft)", border: "var(--color-warning)", icon: "⚠" },
    error:   { bg: "var(--color-error-soft)",   border: "var(--color-error)",   icon: "✕" },
  };
  const { bg, border, icon } = config[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      style={{
        display:      "flex",
        gap:          "var(--space-3)",
        padding:      "var(--space-4)",
        background:   bg,
        border:       `1.5px solid ${border}`,
        borderRadius: "var(--radius-lg)",
      }}
    >
      <span style={{ color: border, fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        {title && <Text variant="label" style={{ color: border, marginBottom: "var(--space-1)" }}>{title}</Text>}
        <Text variant="bodySm" style={{ color: "var(--color-text)" }}>{children}</Text>
      </div>
      {onClose && (
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: border, padding: 0 }}>
          ✕
        </button>
      )}
    </motion.div>
  );
}

/**
 * Toast notification — call showToast() hook to trigger.
 * Usage: const { showToast, ToastContainer } = useToast();
 */
interface ToastItem {
  id:      number;
  message: string;
  type:    AlertType;
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  let counter = useRef(0);

  function showToast(message: string, type: AlertType = "success") {
    const id = ++counter.current;
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2800);
  }

  function ToastContainer() {
    const icons: Record<AlertType, string> = { success: "✓", error: "✕", warning: "⚠", info: "ℹ" };
    const colors: Record<AlertType, string> = {
      success: "var(--color-success)", error: "var(--color-error)",
      warning: "var(--color-warning)", info: "var(--color-info)",
    };
    return (
      <div style={{ position: "fixed", bottom: "var(--space-8)", right: "var(--space-8)", zIndex: 999, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0,  scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              style={{
                display:      "flex",
                alignItems:   "center",
                gap:          "var(--space-3)",
                padding:      "var(--space-4) var(--space-5)",
                background:   "var(--color-surface-raised)",
                border:       `1px solid ${colors[t.type]}33`,
                borderRadius: "var(--radius-xl)",
                boxShadow:    "var(--shadow-xl)",
                minWidth:     "260px",
              }}
            >
              <span style={{ color: colors[t.type], fontWeight: "var(--weight-bold)" }}>{icons[t.type]}</span>
              <Text variant="bodySm" style={{ color: "var(--color-text)", flex: 1 }}>{t.message}</Text>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  return { showToast, ToastContainer };
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. DIVIDERS
// ─────────────────────────────────────────────────────────────────────────────

export function Divider({ label, style }: { label?: string; style?: React.CSSProperties }) {
  if (label) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", ...style }}>
        <div style={{ flex: 1, height: 1, background: "var(--color-border)" }} />
        <span style={{ ...typographyStyles.overline, whiteSpace: "nowrap" }}>{label}</span>
        <div style={{ flex: 1, height: 1, background: "var(--color-border)" }} />
      </div>
    );
  }
  return <div style={{ height: 1, background: "var(--color-border)", ...style }} />;
}

export function DecorativeDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--space-3)", padding: "var(--space-1) 0" }}>
      <div style={{ width: 48, height: 1, background: "var(--color-border)" }} />
      <div style={{ width: 7, height: 7, borderRadius: "var(--radius-full)", background: "var(--color-accent)" }} />
      <div style={{ width: 7, height: 7, borderRadius: "var(--radius-full)", background: "var(--color-primary)" }} />
      <div style={{ width: 48, height: 1, background: "var(--color-border)" }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 11. TOOLTIP
// ─────────────────────────────────────────────────────────────────────────────

export function Tooltip({
  label, children, position = "top",
}: { label: string; children: ReactNode; position?: "top" | "bottom" | "left" | "right" }) {
  const [visible, setVisible] = useState(false);
  const pos: Record<string, React.CSSProperties> = {
    top:    { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    bottom: { top:    "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    left:   { right:  "calc(100% + 8px)", top:  "50%", transform: "translateY(-50%)" },
    right:  { left:   "calc(100% + 8px)", top:  "50%", transform: "translateY(-50%)" },
  };
  return (
    <span style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.12 }}
            style={{
              position:     "absolute",
              ...pos[position],
              background:   "var(--color-surface-raised)",
              color:        "var(--color-text)",
              border:       "1px solid var(--color-border-strong)",
              padding:      "var(--space-1) var(--space-3)",
              borderRadius: "var(--radius-md)",
              fontSize:     "var(--text-xs)",
              fontFamily:   "var(--font-body)",
              fontWeight:   "var(--weight-medium)",
              whiteSpace:   "nowrap",
              zIndex:       100,
              pointerEvents:"none",
              boxShadow:    "var(--shadow-md)",
            }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 12. PROGRESS BAR
// ─────────────────────────────────────────────────────────────────────────────

export function ProgressBar({
  value = 0, max = 100, label, showValue = true,
}: { value?: number; max?: number; label?: string; showValue?: boolean }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div style={{ width: "100%" }}>
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)" }}>
          {label && <Text variant="label">{label}</Text>}
          {showValue && <Text variant="caption">{Math.round(pct)}%</Text>}
        </div>
      )}
      <div style={{ height: 6, background: "var(--color-border)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0, 0, 0.2, 1] }}
          style={{
            height:       "100%",
            background:   "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
            borderRadius: "var(--radius-full)",
          }}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 13. LAYOUT: CONTAINER, SECTION, SECTION HEADER
// ─────────────────────────────────────────────────────────────────────────────

type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl";

export function Container({
  children, size = "xl", style,
}: { children: ReactNode; size?: ContainerSize; style?: React.CSSProperties }) {
  const maxWidths: Record<ContainerSize, string> = {
    sm:  "var(--container-sm)",
    md:  "var(--container-md)",
    lg:  "var(--container-lg)",
    xl:  "var(--container-xl)",
    "2xl": "var(--container-2xl)",
  };
  return (
    <div style={{ maxWidth: maxWidths[size], margin: "0 auto", padding: "0 var(--space-8)", ...style }}>
      {children}
    </div>
  );
}

export function Section({
  children, background, style,
}: { children: ReactNode; background?: string; style?: React.CSSProperties }) {
  return (
    <section style={{ padding: "var(--space-24) 0", background: background || "transparent", ...style }}>
      {children}
    </section>
  );
}

export function SectionHeader({
  overline, title, description, centered = false,
}: { overline?: string; title: string; description?: string; centered?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
      style={{
        textAlign:    centered ? "center" : "left",
        maxWidth:     centered ? 600 : "none",
        margin:       centered ? "0 auto" : undefined,
        marginBottom: "var(--space-12)",
      }}
    >
      {overline && <SectionLabel>{overline}</SectionLabel>}
      <GradientHeading style={{ marginBottom: description ? "var(--space-4)" : 0 }}>
        {title}
      </GradientHeading>
      {description && (
        <Text variant="bodyLg" style={{ marginTop: "var(--space-4)" }}>
          {description}
        </Text>
      )}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 14. NAVBAR
// ─────────────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Menu",        href: "#menu" },
  { label: "How it works",href: "#how" },
  { label: "Partners",    href: "#partners" },
  { label: "About",       href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position:   "sticky",
        top:        0,
        zIndex:     50,
        display:    "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding:    "var(--space-4) var(--space-8)",
        background: scrolled ? "rgba(8,2,0,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom:   scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
        transition: `all var(--duration-normal) var(--ease-standard)`,
      }}
    >
      {/* Logo */}
      <span style={{ ...typographyStyles.h1, fontSize: "var(--text-xl)" }}>
        Eat<span style={{ color: "var(--color-accent)" }}>Fresh</span>
      </span>

      {/* Nav links */}
      <ul style={{ display: "flex", gap: "var(--space-8)", listStyle: "none" }}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              style={{
                ...typographyStyles.bodySm,
                color:      "var(--color-text-secondary)",
                position:   "relative",
                display:    "inline-block",
                transition: `color var(--duration-fast) var(--ease-standard)`,
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-accent)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-text-secondary)")}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right side */}
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
        {/* Theme toggle */}
        <Tooltip label={isDark ? "Light mode" : "Dark mode"}>
          <button
            onClick={toggle}
            style={{
              background:   "var(--color-surface-overlay)",
              border:       "1px solid var(--color-border)",
              borderRadius: "var(--radius-full)",
              width:        36, height: 36,
              display:      "flex", alignItems: "center", justifyContent: "center",
              cursor:       "pointer", color: "var(--color-text-secondary)",
              fontSize:     "16px",
              transition:   `all var(--duration-fast) var(--ease-standard)`,
            }}
          >
            {isDark ? "☀" : "🌙"}
          </button>
        </Tooltip>
        <Button variant="ghost" size="sm">Log in</Button>
        <Button variant="primary" size="sm">Order now</Button>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 15. HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────

const HERO_INGREDIENTS = ["🫛", "🥕", "🍗", "🥦", "🍋"];

interface HeroProps {
  headline?:     string;
  subheadline?:  string;
  ctaPrimary?:   string;
  ctaSecondary?: string;
  badge?:        string;
}

export function HeroSection({
  headline     = "Eat Local, Eat Healthy. Feel Great.",
  subheadline  = "Chef-crafted meals built around your goals — delivered fresh to your door every week.",
  ctaPrimary   = "Start your plan",
  ctaSecondary = "Explore menu",
  badge        = "Farm-to-table delivery",
}: HeroProps) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        display:  "grid",
        gridTemplateColumns: "1fr 1fr",
        gap:      "var(--space-12)",
        alignItems: "center",
        padding:  "var(--space-24) var(--space-8)",
        minHeight: "580px",
        background: "var(--color-bg)",
      }}
    >
      {/* Radial glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        background: "var(--gradient-hero)",
      }} />

      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
        backgroundSize: "120px 120px", opacity: 0.12,
      }} />

      {/* Left — copy */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}
        style={{ position: "relative", zIndex: 1 }}
      >
        <Tag label={badge} color="gold" size="md" />
        <h1
          style={{
            ...typographyStyles.displayHero,
            fontSize:      "clamp(2.5rem, 5.5vw, var(--text-5xl))",
            margin:        "var(--space-5) 0",
          }}
        >
          {/* Render headline with first word in brand red */}
          <span style={{ color: "var(--color-primary)" }}>Eat </span>
          <em style={{ fontStyle: "normal", color: "var(--color-peach)" }}>
            {headline.replace(/^Eat /, "")}
          </em>
        </h1>
        <Text variant="bodyLg" style={{ maxWidth: "440px", marginBottom: "var(--space-8)" }}>
          {subheadline}
        </Text>
        <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
          <Button variant="primary" size="lg">{ctaPrimary}</Button>
          <Button variant="gold"    size="lg">{ctaSecondary}</Button>
        </div>
      </motion.div>

      {/* Right — 3D canvas slot */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0, 0, 0.2, 1] }}
        style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-5)" }}
      >
        {/*
          ┌─ THREE.JS CANVAS SLOT ────────────────────────────────────────────┐
          │  Replace this div with:                                            │
          │    <Canvas>                                                        │
          │      <FloatingBowl />     (GLTF/GLB model)                        │
          │      <PointLight ... />                                            │
          │    </Canvas>                                                       │
          │  Use useFrame + GSAP ScrollTrigger for scroll-bound animation.    │
          └───────────────────────────────────────────────────────────────────┘
        */}
        <div
          style={{
            width:        "240px",
            height:       "240px",
            borderRadius: "var(--radius-full)",
            background:   "radial-gradient(circle, rgba(166,45,14,0.22) 0%, transparent 70%)",
            border:       "1px solid var(--color-border-gold)",
            display:      "flex",
            alignItems:   "center",
            justifyContent: "center",
            fontSize:     "80px",
            animation:    "bowlFloat 3.5s ease-in-out infinite, glowPulse 4s ease-in-out infinite",
          }}
        >
          🥗
        </div>

        {/* Ingredient chips — will animate in via GSAP on scroll */}
        <div style={{ display: "flex", gap: "var(--space-3)" }}>
          {HERO_INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing}
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
              style={{
                width:        "50px",
                height:       "50px",
                borderRadius: "var(--radius-full)",
                background:   "var(--color-surface)",
                border:       "1px solid var(--color-border-gold)",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                fontSize:     "22px",
                boxShadow:    "var(--shadow-md)",
              }}
            >
              {ing}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 16. STATS BAR
// ─────────────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "50K+", label: "Happy customers" },
  { value: "200+", label: "Menu items" },
  { value: "98%",  label: "On-time delivery" },
  { value: "40+",  label: "Local farm partners" },
];

export function StatsBar() {
  return (
    <div
      style={{
        display:      "flex",
        justifyContent: "center",
        background:   "var(--color-surface)",
        borderTop:    "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
        padding:      "var(--space-6) var(--space-8)",
        overflowX:    "auto",
      }}
    >
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          style={{ textAlign: "center", padding: "0 var(--space-12)", position: "relative", flexShrink: 0 }}
        >
          {i > 0 && (
            <span style={{
              position: "absolute", left: 0, top: "10%",
              height: "80%", width: "1px",
              background: "var(--color-border-gold)",
            }} />
          )}
          <Text variant="displayMd" style={{ color: "var(--color-accent)", marginBottom: "var(--space-1)" }}>
            {s.value}
          </Text>
          <Text variant="caption">{s.label}</Text>
        </motion.div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 17. GOAL PLANNER SECTION
// ─────────────────────────────────────────────────────────────────────────────

interface GoalOption { label: string; calories: number; }

const GOAL_OPTIONS: GoalOption[] = [
  { label: "Lose Weight",          calories: 1800 },
  { label: "Maintain",             calories: 2200 },
  { label: "Gain Muscle",          calories: 2800 },
  { label: "Athletic Performance", calories: 2400 },
];

export function GoalPlannerSection() {
  const [activeGoal, setActiveGoal] = useState<GoalOption>(GOAL_OPTIONS[0]);
  const [calories, setCalories]     = useState(1800);

  const protein = Math.round((calories * 0.30) / 4);
  const carbs   = Math.round((calories * 0.50) / 4);
  const fat     = Math.round((calories * 0.20) / 9);
  const pct     = Math.round(((calories - 1200) / (3500 - 1200)) * 100);
  const circumference = 2 * Math.PI * 70;
  const dashFill      = (pct / 100) * circumference;

  function handleGoal(g: GoalOption) {
    setActiveGoal(g);
    setCalories(g.calories);
  }

  return (
    <Section>
      <Container>
        <SectionHeader
          overline="Nutrition planner"
          title="Built around your goals"
          description="Tell us what you're working toward and we'll dial in your daily targets automatically."
        />

        {/* Goal tabs */}
        <div style={{ display: "flex", gap: "var(--space-3)", marginBottom: "var(--space-10)", flexWrap: "wrap" }}>
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g.label}
              onClick={() => handleGoal(g)}
              style={{
                padding:      "var(--space-2) var(--space-5)",
                borderRadius: "var(--radius-full)",
                fontFamily:   "var(--font-display)",
                fontSize:     "var(--text-sm)",
                fontWeight:   "var(--weight-semibold)",
                border:       `1.5px solid ${activeGoal.label === g.label ? "var(--color-primary)" : "var(--color-border-gold)"}`,
                background:   activeGoal.label === g.label ? "var(--gradient-primary)" : "transparent",
                color:        activeGoal.label === g.label ? "#ffffff" : "var(--color-text-secondary)",
                cursor:       "pointer",
                transition:   `all var(--duration-normal) var(--ease-standard)`,
                transform:    activeGoal.label === g.label ? "scale(1.04)" : "scale(1)",
              }}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Calorie card */}
        <Card padding="lg" style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: "var(--space-10)", alignItems: "center" }}>
          <div>
            <RangeSlider
              min={1200} max={3500} step={50}
              value={calories} onChange={setCalories}
              label="Calories per day" showValue
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>
              {[
                { label: "Protein", value: `${protein}g` },
                { label: "Carbs",   value: `${carbs}g`   },
                { label: "Fat",     value: `${fat}g`      },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    background:   "var(--color-surface-overlay)",
                    border:       "1px solid var(--color-border)",
                    borderRadius: "var(--radius-xl)",
                    padding:      "var(--space-4)",
                    textAlign:    "center",
                  }}
                >
                  <Text variant="h2" style={{ color: "var(--color-primary)" }}>{m.value}</Text>
                  <Text variant="caption" style={{ marginTop: "var(--space-1)" }}>{m.label}</Text>
                </div>
              ))}
            </div>
          </div>

          {/* SVG Donut */}
          <div style={{ position: "relative", width: "160px", height: "160px", margin: "0 auto" }}>
            <svg viewBox="0 0 180 180" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
              <circle cx="90" cy="90" r="70" fill="none" stroke="var(--color-border)" strokeWidth="18" />
              <motion.circle
                cx="90" cy="90" r="70" fill="none"
                stroke="var(--color-primary)" strokeWidth="18" strokeLinecap="round"
                animate={{ strokeDasharray: `${dashFill} ${circumference}` }}
                transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
                strokeDasharray={`${dashFill} ${circumference}`}
              />
            </svg>
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <Text variant="displayMd" style={{ fontSize: "var(--text-2xl)", color: "var(--color-primary)" }}>{pct}%</Text>
              <Text variant="caption">of daily goal</Text>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 18. EMPTY STATE
// ─────────────────────────────────────────────────────────────────────────────

export function EmptyState({
  icon, title, description, action, actionLabel,
}: { icon?: ReactNode; title: string; description?: string; action?: () => void; actionLabel?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "var(--space-24) var(--space-8)", textAlign: "center" }}
    >
      <div style={{
        width: 80, height: 80, borderRadius: "var(--radius-2xl)",
        background: "var(--color-primary-soft)", color: "var(--color-primary)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 32, marginBottom: "var(--space-6)",
        border: "1px solid var(--color-border)",
      }}>
        {icon || "🍽"}
      </div>
      <Text variant="h2" style={{ marginBottom: "var(--space-2)" }}>{title}</Text>
      {description && (
        <Text variant="bodyLg" style={{ maxWidth: 360, marginBottom: "var(--space-6)" }}>
          {description}
        </Text>
      )}
      {action && <Button variant="primary" onClick={action}>{actionLabel || "Get started"}</Button>}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 19. FOOTER
// ─────────────────────────────────────────────────────────────────────────────

const FOOTER_COLS = [
  { title: "Company",  links: ["About us", "Careers", "Press", "Blog"] },
  { title: "Product",  links: ["How it works", "Meal plans", "This week's menu", "Partners"] },
  { title: "Support",  links: ["Help centre", "Contact us", "Delivery info", "Allergens"] },
];

export function Footer() {
  return (
    <footer style={{
      background:   "var(--color-surface)",
      borderTop:    "1px solid var(--color-border)",
      padding:      "var(--space-16) var(--space-8) var(--space-8)",
    }}>
      <div style={{ maxWidth: "var(--container-xl)", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "var(--space-12)", marginBottom: "var(--space-12)" }}>
          {/* Brand */}
          <div>
            <Text variant="h1" style={{ marginBottom: "var(--space-3)" }}>
              Eat<span style={{ color: "var(--color-accent)" }}>Fresh</span>
            </Text>
            <Text variant="bodySm" style={{ maxWidth: "200px" }}>
              Real food, real flavour. Built for how you live and what you&apos;re working toward.
            </Text>
          </div>

          {/* Link cols */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <SectionLabel>{col.title}</SectionLabel>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{ ...typographyStyles.bodySm, color: "var(--color-text-secondary)", transition: `color var(--duration-fast) var(--ease-standard)` }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-accent)")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-text-secondary)")}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <DecorativeDivider />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "var(--space-6)", flexWrap: "wrap", gap: "var(--space-4)" }}>
          <Text variant="caption">&copy; 2026 EatFresh Ltd. All rights reserved.</Text>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <button
                key={item}
                style={{
                  ...typographyStyles.caption,
                  background:   "transparent",
                  border:       "1px solid var(--color-border)",
                  borderRadius: "var(--radius-lg)",
                  padding:      "var(--space-1) var(--space-3)",
                  cursor:       "pointer",
                  transition:   `all var(--duration-fast) var(--ease-standard)`,
                  color:        "var(--color-muted)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border-gold)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-muted)";
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}