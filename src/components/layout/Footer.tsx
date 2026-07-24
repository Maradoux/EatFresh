import { Text } from "../ui/ui";
import { SectionLabel } from "../ui/ui";
import {
  RiInstagramLine,
  RiFacebookCircleFill,
  RiTiktokFill,
} from "react-icons/ri";

export const typographyStyles = {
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

  caption: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-xs)",
    color: "var(--color-muted)",
    lineHeight: "var(--leading-normal)",
  },
} as const;

const footerCols = [
  { title: "Company", links: ["About us", "Careers", "Press", "Blog"] },
  {
    title: "Product",
    links: ["How it works", "Meal plans", "This week's menu", "Partners"],
  },
  {
    title: "Support",
    links: ["Help centre", "Contact us", "Delivery info", "Allergens"],
  },
];

const socialLinks = [
  {
    icon: <RiInstagramLine size={20} />,
    text: "eatfresh_insta",
    url: "https://instagram.com/eatfresh_insta",
  },
  {
    icon: <RiFacebookCircleFill size={20} />,
    text: "eatfresh_book",
    url: "https://facebook.com/eatfresh_book",
  },
  {
    icon: <RiTiktokFill size={20} />,
    text: "eatfresh_tok",
    url: "https://tiktok.com/@eatfresh_tok",
  },
];
export function Footer() {
  return (
    <footer
      style={{
        // background: "radial-gradient(ellipse at bottom , rgba(166,45,14,0.22) 0%, transparent 30%)",
         padding: "clamp(1.5rem, 4vw, 4rem)",
        backgroundSize: "50px 50px",
      }}
    >
      <div style={{ maxWidth: "var(--container-2xl)", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 2fr))",
            gap: "var(--space-12)",
            marginBottom: "var(--space-12)",
          }}
        >
          {/* Link cols */}
          {footerCols.map((col) => (
            <div key={col.title}>
              <SectionLabel>{col.title}</SectionLabel>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                  marginTop: "var(--space-4)",
                }}
              >
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{
                        ...typographyStyles.body,
                        color: "var(--color-text)",
                        transition: `color var(--duration-fast) var(--ease-standard)`,
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color =
                          "var(--color-accent)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color =
                          "var(--color-text-secondary)")
                      }
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2)",
            }}
          >
            <Text variant="body" style={{ maxWidth: "400px", margin: 0 }}>
              Real food, real flavour. Built for how you live and what
              you&apos;re working toward.
            </Text>

            <div style={{ marginTop: "var(--space-2)" }}>
              <SectionLabel>Follow us on</SectionLabel>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "var(--space-4)",
                }}
              >
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--color-text-secondary)", // Soft muted baseline color
                      transition:
                        "all var(--duration-fast) var(--ease-standard)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--color-accent)";
                      (e.currentTarget as HTMLElement).style.transform =
                        "translateY(-1px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--color-text-secondary)";
                      (e.currentTarget as HTMLElement).style.transform =
                        "translateY(0)";
                    }}
                  >
                    <span style={{ display: "flex", fontSize: "1.25rem" }}>
                      {link.icon}
                    </span>
                    <span>{link.text}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Brand */}
        <div
          style={{
            width: "100%",
            maxWidth: "100%",
          }}
        >
          <Text
            style={{
              marginBottom: "var(--space-3)",
              letterSpacing: "0.1rem",
              fontSize: "clamp(5rem, 12vw, 15rem)",
              lineHeight: 1,
              fontWeight: "bold",
              margin: "auto",
            }}
          >
            EAT<span style={{ color: "var(--color-accent)" }}>fresh</span>
          </Text>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "var(--space-2)",
            marginTop: "var(--space-6)",
          }}
        >
          <Text variant="body">
            &copy; 2026 EatFresh Ltd. All rights reserved.
          </Text>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(
              (item) => (
                <button
                  key={item}
                  style={{
                    ...typographyStyles.body,
                    background: "transparent",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "var(--space-1) var(--space-3)",
                    cursor: "pointer",
                    transition: `all var(--duration-fast) var(--ease-standard)`,
                    color: "var(--color-muted)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--color-border-gold)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--color-accent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--color-border)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--color-muted)";
                  }}
                >
                  {item}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
