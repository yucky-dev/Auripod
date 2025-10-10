import { useAppStore } from "@/store/appStore";
import FeedPost from "./FeedPost";

export default function Feed() {
  const { posts, secretsMode } = useAppStore();

  const visiblePosts = posts.filter((p) => {
    if (p.deleted) return false;
    if (secretsMode) return p.isSecret;
    return true;
  });

  if (visiblePosts.length === 0) {
    return (
      <div
        className="cosmic-bg"
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: secretsMode
              ? "radial-gradient(circle, rgba(182,234,218,0.15) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
            border: `1px solid ${secretsMode ? "rgba(182,234,218,0.3)" : "rgba(168,85,247,0.3)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
          }}
        >
          {secretsMode ? "🙈" : "🎙"}
        </div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "15px",
            color: "rgba(238,238,238,0.5)",
            textAlign: "center",
            maxWidth: "240px",
          }}
        >
          {secretsMode
            ? "No secrets here. Yet."
            : "Nothing in the void. Be the first."}
        </p>
      </div>
    );
  }

  return (
    <div className="feed-container" data-testid="feed-container">
      {visiblePosts.map((post) => (
        <FeedPost key={post.id} post={post} />
      ))}
    </div>
  );
}
