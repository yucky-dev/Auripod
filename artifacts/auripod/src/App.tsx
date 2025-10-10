import { useState, useCallback } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TopNav from "@/components/TopNav";
import BottomNav from "@/components/BottomNav";
import Feed from "@/components/Feed";
import RecordingModal from "@/components/RecordingModal";
import SplashScreen from "@/components/SplashScreen";
import { useAppStore } from "@/store/appStore";

const queryClient = new QueryClient();

function AuripodApp() {
  const { recordModalOpen, secretsMode } = useAppStore();
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashDone = useCallback(() => setSplashDone(true), []);

  return (
    <div
      className={`cosmic-bg ${secretsMode ? "secrets-mode" : ""}`}
      style={{
        height: "100dvh",
        maxHeight: "100dvh",
        width: "100%",
        maxWidth: "100vw",
        overflow: "hidden",
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
      }}
      data-testid="app-root"
    >
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      <TopNav />

      <main
        style={{
          flex: 1,
          marginTop: "90px",
          marginBottom: "80px",
          overflow: "hidden",
          position: "relative",
        }}
        data-testid="main-feed"
      >
        <Feed />
      </main>

      <BottomNav />

      {recordModalOpen && <RecordingModal />}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuripodApp />
    </QueryClientProvider>
  );
}
