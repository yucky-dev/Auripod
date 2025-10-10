import { Library, Mic, Compass } from "lucide-react";
import { useAppStore } from "@/store/appStore";

export default function BottomNav() {
  const { activeNav, secretsMode, setActiveNav, openRecordModal } = useAppStore();

  const accentColor = secretsMode
    ? "#B6EADA"
    : "transparent";
  const activeIconStyle = (nav: string) => ({
    color:
      activeNav === nav
        ? secretsMode
          ? "#B6EADA"
          : "#a855f7"
        : "rgba(238,238,238,0.4)",
    filter:
      activeNav === nav
        ? secretsMode
          ? "drop-shadow(0 0 6px rgba(182,234,218,0.9))"
          : "drop-shadow(0 0 6px rgba(168,85,247,0.9))"
        : "none",
    transition: "all 0.3s ease",
  });

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around"
      style={{
        background: "linear-gradient(0deg, rgba(3,0,28,0.97) 60%, transparent 100%)",
        paddingTop: "12px",
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(139,92,246,0.12)",
      }}
      data-testid="bottom-nav"
    >
      <button
        className={`bottom-nav-btn ${activeNav === "library" ? "active" : ""}`}
        onClick={() => setActiveNav("library")}
        data-testid="nav-library"
        aria-label="Library"
      >
        <Library size={22} style={activeIconStyle("library")} />
        <span
          style={{
            fontSize: "10px",
            color: activeNav === "library"
              ? secretsMode ? "#B6EADA" : "#a855f7"
              : "rgba(238,238,238,0.35)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            letterSpacing: "0.05em",
          }}
        >
          Library
        </span>
      </button>

      <button
        className="record-btn"
        onClick={openRecordModal}
        data-testid="nav-record"
        aria-label="Record"
        style={secretsMode ? {
          background: "linear-gradient(135deg, #B6EADA, #22D3EE)",
          boxShadow: "0 0 20px rgba(182,234,218,0.6), 0 0 40px rgba(34,211,238,0.3)",
        } : {}}
      >
        <Mic size={26} color="rgba(3,0,28,0.9)" strokeWidth={2.5} />
      </button>

      <button
        className={`bottom-nav-btn ${activeNav === "explore" ? "active" : ""}`}
        onClick={() => setActiveNav("explore")}
        data-testid="nav-explore"
        aria-label="Explore"
      >
        <Compass size={22} style={activeIconStyle("explore")} />
        <span
          style={{
            fontSize: "10px",
            color: activeNav === "explore"
              ? secretsMode ? "#B6EADA" : "#a855f7"
              : "rgba(238,238,238,0.35)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            letterSpacing: "0.05em",
          }}
        >
          Explore
        </span>
      </button>
    </nav>
  );
}
