import { Ghost } from "lucide-react";
import WaveformLogo from "./WaveformLogo";
import { useAppStore } from "@/store/appStore";

export default function TopNav() {
  const { secretsMode, toggleSecretsMode } = useAppStore();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 pt-safe"
      style={{
        background: "linear-gradient(180deg, rgba(3,0,28,0.95) 60%, transparent 100%)",
        paddingBottom: "8px",
        paddingTop: "calc(env(safe-area-inset-top, 0px) + 10px)",
      }}
      data-testid="top-nav"
    >
      <div style={{ width: 44 }} />

      <div className="flex flex-col items-center gap-0.5">
        <WaveformLogo size={52} />
        <span
          className="gradient-text"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 800,
            fontSize: "15px",
            letterSpacing: "0.2em",
            lineHeight: 1,
            marginTop: "3px",
          }}
        >
          AURIPOD
        </span>
        <span
          style={{
            fontSize: "9px",
            letterSpacing: "0.12em",
            color: "rgba(238,238,238,0.45)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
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
            color: secretsMode ? "#B6EADA" : "rgba(238,238,238,0.6)",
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
