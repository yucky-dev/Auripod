import { useEffect, useState } from "react";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 300);
    const t2 = setTimeout(() => setPhase("out"), 2000);
    const t3 = setTimeout(onDone, 2500);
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
          "linear-gradient(135deg, rgba(48,30,103,0.8) 0%, rgba(3,0,28,1) 50%, rgba(91,143,185,0.1) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        zIndex: 9999,
        transition: "opacity 0.5s ease",
        opacity: phase === "out" ? 0 : 1,
        pointerEvents: phase === "out" ? "none" : "all",
      }}
      data-testid="splash-screen"
    >
      <div
        style={{
          transform: phase === "hold" ? "scale(1)" : "scale(0.8)",
          opacity: phase === "hold" ? 1 : 0,
          transition: "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "28px",
            overflow: "hidden",
            boxShadow:
              "0 0 30px rgba(139,92,246,0.7), 0 0 60px rgba(139,92,246,0.35), 0 0 90px rgba(236,72,153,0.2)",
          }}
        >
          <img
            src="/auripod-logo.jpg"
            alt="Auripod"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          opacity: phase === "hold" ? 1 : 0,
          transform: phase === "hold" ? "translateY(0)" : "translateY(14px)",
          transition: "opacity 0.5s ease 0.25s, transform 0.5s ease 0.25s",
        }}
      >
        <div
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 900,
            fontSize: "30px",
            letterSpacing: "0.25em",
            background: "linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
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
            color: "rgba(238,238,238,0.38)",
            marginTop: "6px",
            textTransform: "uppercase",
          }}
        >
          Unfiltered. Unstored. Unstoppable.
        </div>
      </div>
    </div>
  );
}
