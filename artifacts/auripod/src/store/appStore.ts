import { create } from "zustand";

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

interface AppState {
  secretsMode: boolean;
  activeNav: "library" | "record" | "explore";
  recordModalOpen: boolean;
  posts: Post[];
  toggleSecretsMode: () => void;
  setActiveNav: (nav: "library" | "record" | "explore") => void;
  openRecordModal: () => void;
  closeRecordModal: () => void;
  toggleLike: (postId: string) => void;
  addPost: (post: Post) => void;
  deletePost: (postId: string) => void;
}

const INITIAL_POSTS: Post[] = [
  {
    id: "post-1",
    username: "@nova_waves",
    avatarInitials: "NW",
    caption: "Late night vibes 🌙 — new ambient track just dropped. 6 hours only.",
    isSecret: false,
    likes: 2841,
    comments: 134,
    liked: false,
    timer: 6,
    expiresAt: Date.now() + 6 * 60 * 60 * 1000,
  },
  {
    id: "post-2",
    username: "@void_poet",
    avatarInitials: "VP",
    caption: "🙈🙊🙉",
    isSecret: true,
    likes: 1337,
    comments: 69,
    liked: false,
    timer: 1,
    expiresAt: Date.now() + 1 * 60 * 60 * 1000,
  },
  {
    id: "post-3",
    username: "@synthl0rd",
    avatarInitials: "SL",
    caption: "Unmastered, unpolished. This is what 3am sounds like.",
    isSecret: false,
    likes: 512,
    comments: 47,
    liked: false,
    timer: 12,
    expiresAt: Date.now() + 12 * 60 * 60 * 1000,
  },
];

export const useAppStore = create<AppState>((set) => ({
  secretsMode: false,
  activeNav: "library",
  recordModalOpen: false,
  posts: INITIAL_POSTS,

  toggleSecretsMode: () => set((s) => ({ secretsMode: !s.secretsMode })),

  setActiveNav: (nav) => set({ activeNav: nav }),

  openRecordModal: () => set({ recordModalOpen: true, activeNav: "record" }),

  closeRecordModal: () => set({ recordModalOpen: false, activeNav: "library" }),

  toggleLike: (postId) =>
    set((s) => ({
      posts: s.posts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    })),

  addPost: (post) => set((s) => ({ posts: [post, ...s.posts] })),

  deletePost: (postId) =>
    set((s) => ({
      posts: s.posts.map((p) => (p.id === postId ? { ...p, deleted: true } : p)),
    })),
}));
