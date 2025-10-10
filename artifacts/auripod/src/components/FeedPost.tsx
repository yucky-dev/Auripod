import { useState } from "react";
import { Heart, MessageCircle, Share2, Lock } from "lucide-react";
import { useAppStore } from "@/store/appStore";

interface Post {
  id: string;
  username: string;
  avatarInitials: string;
  caption: string;
  isSecret: boolean;
  likes: number;
  comments: number;
  liked: boolean;
  timer?: number;
  expiresAt?: number;
  deleted?: boolean;
}

interface FeedPostProps {
  post: Post;
}

function formatCount(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return String(n);
}

function WaveformSVG({ isSecret, secretsMode }: { isSecret: boolean; secretsMode: boolean }) {
  const bars = [8, 24, 14, 40, 32, 48, 36, 28, 44, 20, 38, 30, 46, 18, 34, 26, 42, 16, 36, 22];
  const color = secretsMode ? "#B6EADA" : "url(#feedWaveGrad)";

  return (
    <svg
      viewBox={`0 0 ${bars.length * 10} 60`}
      className={isSecret ? "secret-blur waveform-glow" : "waveform-glow"}
      style={{
        width: "100%",
        height: "80px",
        display: "block",
      }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="feedWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 10 + 2}
          y={(60 - h) / 2}
          width={6}
          height={h}
          rx={3}
          fill={color}
          opacity={0.7 + (i % 3) * 0.1}
          style={{
            animation: `waveBar${i % 4} ${1.5 + (i % 3) * 0.3}s ease-in-out infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes waveBar0 { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.4)} }
        @keyframes waveBar1 { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(0.6)} }
        @keyframes waveBar2 { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.2)} }
        @keyframes waveBar3 { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(0.8)} }
      `}</style>
    </svg>
  );
}

export default function FeedPost({ post }: FeedPostProps) {
  const { toggleLike, secretsMode } = useAppStore();
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 2000);
    if (navigator.share) {
      navigator.share({
        title: "Auripod",
        text: post.isSecret ? "Secret audio 🙈" : post.caption,
        url: window.location.href,
      }).catch(() => {});
    }
  };

  if (post.deleted) return null;

  return (
    <div className="feed-post cosmic-bg" data-testid={`post-${post.id}`}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 40%, rgba(48,30,103,0.3) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
        }}
      >
        <WaveformSVG isSecret={post.isSecret} secretsMode={secretsMode} />
      </div>

      <div
        style={{
          position: "relative",
          padding: "0 16px 100px 16px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <div style={{ flex: 1, paddingRight: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: secretsMode
                  ? "linear-gradient(135deg, #B6EADA, #22D3EE)"
                  : "linear-gradient(135deg, #a855f7, #ec4899)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                color: "#03001C",
                flexShrink: 0,
                boxShadow: secretsMode
                  ? "0 0 12px rgba(182,234,218,0.5)"
                  : "0 0 12px rgba(168,85,247,0.5)",
              }}
              data-testid={`avatar-${post.id}`}
            >
              {post.isSecret ? "?" : post.avatarInitials}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  color: "#EEEEEE",
                  letterSpacing: "0.02em",
                  filter: post.isSecret ? "blur(6px)" : "none",
                  userSelect: post.isSecret ? "none" : "auto",
                }}
                data-testid={`username-${post.id}`}
              >
                {post.isSecret ? "@secret_user" : post.username}
              </div>
              {post.timer && (
                <div className="ephemeral-tag" style={{ marginTop: "2px" }}>
                  <Lock size={9} />
                  <span>{post.timer}h</span>
                </div>
              )}
            </div>
          </div>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "14px",
              color: "rgba(238,238,238,0.85)",
              lineHeight: "1.5",
              filter: post.isSecret ? "blur(6px)" : "none",
              userSelect: post.isSecret ? "none" : "auto",
              maxWidth: "260px",
            }}
            data-testid={`caption-${post.id}`}
          >
            {post.caption}
          </p>

          <div
            className="progress-bar-track"
            style={{ height: "3px", marginTop: "10px", maxWidth: "200px" }}
          >
            <div
              className="progress-bar-fill"
              style={{ width: `${Math.random() * 60 + 20}%` }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            paddingBottom: "4px",
          }}
        >
          <button
            className={`action-btn ${post.liked ? "liked" : ""}`}
            onClick={() => toggleLike(post.id)}
            data-testid={`like-btn-${post.id}`}
            aria-label="Like"
          >
            <Heart
              size={26}
              fill={post.liked ? (secretsMode ? "#B6EADA" : "#ec4899") : "none"}
              color={post.liked ? (secretsMode ? "#B6EADA" : "#ec4899") : "rgba(238,238,238,0.75)"}
              strokeWidth={1.8}
            />
            <span
              style={{
                fontSize: "11px",
                color: "rgba(238,238,238,0.6)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {formatCount(post.likes)}
            </span>
          </button>

          <button
            className="action-btn"
            data-testid={`comment-btn-${post.id}`}
            aria-label="Comment"
          >
            <MessageCircle size={26} color="rgba(238,238,238,0.75)" strokeWidth={1.8} />
            <span
              style={{
                fontSize: "11px",
                color: "rgba(238,238,238,0.6)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {formatCount(post.comments)}
            </span>
          </button>

          <button
            className="action-btn"
            onClick={handleShare}
            data-testid={`share-btn-${post.id}`}
            aria-label="Share"
          >
            <Share2
              size={24}
              color={shared ? (secretsMode ? "#B6EADA" : "#a855f7") : "rgba(238,238,238,0.75)"}
              strokeWidth={1.8}
            />
            <span
              style={{
                fontSize: "11px",
                color: "rgba(238,238,238,0.6)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {shared ? "Shared!" : "Share"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
