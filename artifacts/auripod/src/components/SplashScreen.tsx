import { useEffect, useState } from "react";
import WaveformLogo from "./WaveformLogo";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 600);
    const t2 = setTimeout(() => setPhase("out"), 2200);
    const t3 = setTimeout(onDone, 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#03001C",
        backgroundImage:
          "linear-gradient(135deg, rgba(48,30,103,0.7) 0%, rgba(3,0,28,1) 50%, rgba(91,143,185,0.1) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        zIndex: 9999,
        transition: "opacity 0.5s ease",
        opacity: phase === "out" ? 0 : phase === "hold" ? 1 : 0,
      }}
      data-testid="splash-screen"
    >
      <div
        style={{
          transform: phase === "hold" ? "scale(1)" : "scale(0.85)",
          transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        <WaveformLogo size={96} />
      </div>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 900,
            fontSize: "28px",
            letterSpacing: "0.25em",
            background: "linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            opacity: phase === "hold" ? 1 : 0,
            transform: phase === "hold" ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.4s ease 0.2s, transform 0.4s ease 0.2s",
          }}
        >
          AURIPOD
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.18em",
            color: "rgba(238,238,238,0.4)",
            marginTop: "4px",
            opacity: phase === "hold" ? 1 : 0,
            transition: "opacity 0.4s ease 0.4s",
            textTransform: "uppercase",
          }}
        >
          Unfiltered. Unstored. Unstoppable.
        </div>
      </div>
    </div>
  );
}
