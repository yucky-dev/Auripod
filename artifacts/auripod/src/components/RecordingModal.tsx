import { useEffect, useRef, useState, useCallback } from "react";
import { X, Mic, MicOff, Upload, Clock } from "lucide-react";
import { useAppStore } from "@/store/appStore";

const TIMER_OPTIONS = [1, 3, 6, 12, 24];

export default function RecordingModal() {
  const { secretsMode, closeRecordModal, addPost } = useAppStore();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);
  const [selectedTimer, setSelectedTimer] = useState(6);
  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "done">("idle");
  const [recordingDuration, setRecordingDuration] = useState(0);
  const durationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const accentColor = secretsMode ? "#B6EADA" : "#a855f7";
  const accentColor2 = secretsMode ? "#22D3EE" : "#ec4899";

  const drawSynesthesiaOrb = useCallback(
    (volume: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const normalizedVol = Math.min(volume / 255, 1);
      const baseRadius = 40 + normalizedVol * 70;
      const blur = 20 + normalizedVol * 40;
      const brightness = 0.4 + normalizedVol * 0.6;

      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius + blur);
      gradient.addColorStop(0, `${accentColor}${Math.round(brightness * 255).toString(16).padStart(2, "0")}`);
      gradient.addColorStop(0.4, `${accentColor2}${Math.round(brightness * 0.7 * 255).toString(16).padStart(2, "0")}`);
      gradient.addColorStop(1, "transparent");

      ctx.save();
      ctx.filter = `blur(${blur * 0.5}px)`;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius + blur, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();

      const innerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius * 0.6);
      innerGrad.addColorStop(0, `rgba(255,255,255,${brightness * 0.9})`);
      innerGrad.addColorStop(0.5, `${accentColor}${Math.round(brightness * 0.8 * 255).toString(16).padStart(2, "0")}`);
      innerGrad.addColorStop(1, "transparent");

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = innerGrad;
      ctx.fill();
      ctx.restore();

      for (let i = 0; i < 3; i++) {
        const ringR = baseRadius * (0.7 + i * 0.15);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `${accentColor}${Math.round((0.3 - i * 0.08) * 255).toString(16).padStart(2, "0")}`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    },
    [accentColor, accentColor2]
  );

  const startVisualization = useCallback(() => {
    const animate = () => {
      if (analyserRef.current) {
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        drawSynesthesiaOrb(avg);
      } else {
        const t = Date.now() / 1000;
        const mockVol = 80 + Math.sin(t * 2) * 40 + Math.sin(t * 5) * 20;
        drawSynesthesiaOrb(mockVol);
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
  }, [drawSynesthesiaOrb]);

  const stopVisualization = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setHasMicPermission(true);

      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsRecording(true);
      setRecordingDuration(0);
      durationRef.current = setInterval(() => {
        setRecordingDuration((d) => d + 1);
      }, 1000);
      startVisualization();
    } catch {
      setHasMicPermission(false);
      setIsRecording(true);
      startVisualization();
    }
  }, [startVisualization]);

  const stopRecording = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setIsRecording(false);
    stopVisualization();
    if (durationRef.current) clearInterval(durationRef.current);
  }, [stopVisualization]);

  const handleUpload = useCallback(() => {
    if (uploadState !== "idle") return;
    setUploadState("uploading");

    setTimeout(() => {
      setUploadState("done");
      const newPost = {
        id: `post-${Date.now()}`,
        username: "@you",
        avatarInitials: "YO",
        caption: "Just dropped something new 🎙",
        isSecret: false,
        likes: 0,
        comments: 0,
        liked: false,
        timer: selectedTimer,
        expiresAt: Date.now() + selectedTimer * 60 * 60 * 1000,
      };
      addPost(newPost);

      setTimeout(() => {
        const store = useAppStore.getState();
        store.deletePost(newPost.id);
      }, selectedTimer * 60 * 60 * 1000);

      setTimeout(() => {
        closeRecordModal();
      }, 1200);
    }, 1800);
  }, [uploadState, selectedTimer, addPost, closeRecordModal]);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.width = canvasRef.current.offsetWidth * window.devicePixelRatio;
      canvasRef.current.height = canvasRef.current.offsetHeight * window.devicePixelRatio;
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    startVisualization();
    return () => {
      stopVisualization();
      stopRecording();
    };
  }, []);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeRecordModal()}>
      <div className="modal-sheet" data-testid="record-modal">
        <div style={{ padding: "24px 20px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <span
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.15em",
                color: secretsMode ? "#B6EADA" : "#a855f7",
                textTransform: "uppercase",
              }}
            >
              Synesthesia
            </span>
            <button
              onClick={closeRecordModal}
              data-testid="close-modal"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "none",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "rgba(238,238,238,0.6)",
              }}
            >
              <X size={16} />
            </button>
          </div>

          <div style={{ position: "relative", marginBottom: "16px" }}>
            <canvas
              ref={canvasRef}
              id="synesthesia-canvas"
              style={{ width: "100%", height: "180px" }}
              data-testid="synesthesia-canvas"
            />
            {isRecording && (
              <div
                style={{
                  position: "absolute",
                  top: "12px",
                  left: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(0,0,0,0.5)",
                  borderRadius: "99px",
                  padding: "4px 10px",
                }}
              >
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#ef4444",
                    animation: "pulse 1s ease-in-out infinite",
                  }}
                />
                <span style={{ fontSize: "12px", fontFamily: "'Inter', sans-serif", color: "#EEEEEE" }}>
                  {formatDuration(recordingDuration)}
                </span>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <button
              onClick={isRecording ? stopRecording : startRecording}
              data-testid="record-toggle"
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                background: isRecording
                  ? "rgba(239,68,68,0.15)"
                  : secretsMode
                    ? "linear-gradient(135deg, rgba(182,234,218,0.2), rgba(34,211,238,0.2))"
                    : "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(236,72,153,0.2))",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: isRecording ? "rgba(239,68,68,0.4)" : secretsMode ? "rgba(182,234,218,0.4)" : "rgba(168,85,247,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                cursor: "pointer",
                color: isRecording ? "#ef4444" : secretsMode ? "#B6EADA" : "#a855f7",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              {isRecording ? (
                <>
                  <MicOff size={18} />
                  Stop
                </>
              ) : (
                <>
                  <Mic size={18} />
                  {hasMicPermission === false ? "Mic Denied (Mock)" : "Record"}
                </>
              )}
            </button>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
              <Clock size={13} color="rgba(238,238,238,0.5)" />
              <span style={{ fontSize: "12px", color: "rgba(238,238,238,0.5)", fontFamily: "'Inter', sans-serif" }}>
                Self-destructs in
              </span>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {TIMER_OPTIONS.map((t) => (
                <button
                  key={t}
                  className={`timer-chip ${selectedTimer === t ? "selected" : ""}`}
                  onClick={() => setSelectedTimer(t)}
                  data-testid={`timer-chip-${t}`}
                >
                  {t}h
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleUpload}
            disabled={uploadState !== "idle"}
            data-testid="upload-btn"
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background:
                uploadState === "done"
                  ? "linear-gradient(135deg, #10B981, #059669)"
                  : secretsMode
                    ? "linear-gradient(135deg, #B6EADA, #22D3EE)"
                    : "linear-gradient(135deg, #a855f7, #ec4899)",
              boxShadow: secretsMode
                ? "0 0 20px rgba(182,234,218,0.4)"
                : "0 0 20px rgba(168,85,247,0.4)",
              cursor: uploadState === "idle" ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.1em",
              color: "#03001C",
              marginBottom: "4px",
              transition: "all 0.3s ease",
              opacity: uploadState === "uploading" ? 0.7 : 1,
            }}
          >
            <Upload size={16} />
            {uploadState === "idle" && "RELEASE TO VOID"}
            {uploadState === "uploading" && "UPLOADING TO SIA..."}
            {uploadState === "done" && "RELEASED ✓"}
          </button>
        </div>
      </div>
    </div>
  );
}
