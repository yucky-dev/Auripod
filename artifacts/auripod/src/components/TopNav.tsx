import { Ghost } from "lucide-react";
import { useAppStore } from "@/store/appStore";

export default function TopNav() {
  const { secretsMode, toggleSecretsMode } = useAppStore();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        background: "linear-gradient(180deg, rgba(3,0,28,0.97) 60%, transparent 100%)",
        paddingBottom: "8px",
        paddingTop: "calc(env(safe-area-inset-top, 0px) + 10px)",
      }}
      data-testid="top-nav"
    >
      <div style={{ width: 44 }} />

      <div className="flex flex-col items-center gap-0.5">
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: secretsMode
              ? "0 0 16px rgba(182,234,218,0.6), 0 0 32px rgba(182,234,218,0.25)"
              : "0 0 16px rgba(139,92,246,0.6), 0 0 32px rgba(139,92,246,0.25)",
            transition: "box-shadow 0.4s ease",
          }}
        >
          <img
            src="/auripod-logo.jpg"
            alt="Auripod"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
        <span
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 800,
            fontSize: "13px",
            letterSpacing: "0.22em",
            lineHeight: 1,
            marginTop: "4px",
            background: secretsMode
              ? "linear-gradient(135deg, #B6EADA 0%, #22D3EE 100%)"
              : "linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            transition: "all 0.4s ease",
          }}
        >
          AURIPOD
        </span>
        <span
          style={{
            fontSize: "8.5px",
            letterSpacing: "0.1em",
            color: "rgba(238,238,238,0.38)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            lineHeight: 1,
          }}
        >
          Unfiltered. Unstored. Unstoppable.
        </span>
      </div>

      <button
        className="ghost-btn"
        onClick={toggleSecretsMode}
        data-testid="ghost-toggle"
        aria-label="Toggle Secrets Mode"
        title="Secrets Mode"
      >
        <Ghost
          size={22}
          style={{
            color: secretsMode ? "#B6EADA" : "rgba(238,238,238,0.55)",
            filter: secretsMode
              ? "drop-shadow(0 0 8px rgba(182,234,218,0.9))"
              : "none",
            transition: "all 0.3s ease",
          }}
        />
      </button>
    </header>
  );
}
