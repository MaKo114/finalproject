export const Colors = {
  primary: "#ea580c", // ส้มอบอุ่นสไตล์ร้านอาหาร / ROASTS
  primarySoft: "#ffedd5",
  secondary: "#0f766e",
  warning: "#d97706",
  danger: "#dc2626",
  success: "#16a34a",

  light: {
    text: "#0f172a",
    textMuted: "#64748b",
    background: "#f8fafc",
    surface: "#ffffff",
    border: "#e2e8f0",
    tabIconDefault: "#64748b",
    tabIconSelected: "#ea580c",
    navColor: "#393a3b",
  },

  dark: {
    text: "#f8fafc",
    textMuted: "#94a3b8",
    background: "#09090b",
    surface: "#18181b",
    border: "#27272a",
    tabIconDefault: "#94a3b8",
    tabIconSelected: "#fb923c",
    navColor: "#393a3b",
  },
} as const;

export type ThemeName = "light" | "dark";
export type ThemeColors = (typeof Colors)[ThemeName];
