import { Platform } from "react-native";

const tintColorLight = "#0F766E";
const tintColorDark = "#2DD4BF";

export const Colors = {
  light: {
    text: "#0F172A",
    textLight: "#475569",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    tint: tintColorLight,
    icon: "#475569",
    tabIconDefault: "#64748B",
    tabIconSelected: tintColorLight,
    primary: "#0F766E",
    danger: "#DC2626",
    income: "#059669",
    expense: "#DC2626",
    warning: "#D97706",
    success: "#059669",
    border: "#E2E8F0",
  },
  dark: {
    text: "#F1F5F9",
    textLight: "#94A3B8",
    background: "#0B1120",
    surface: "#111827",
    tint: tintColorDark,
    icon: "#94A3B8",
    tabIconDefault: "#64748B",
    tabIconSelected: tintColorDark,
    primary: "#14B8A6",
    danger: "#F87171",
    income: "#34D399",
    expense: "#F87171",
    warning: "#FBBF24",
    success: "#34D399",
    border: "#1E293B",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "System",
    serif: "Georgia",
    rounded: "System",
    mono: "Menlo",
  },
  default: {
    sans: "sans-serif",
    serif: "serif",
    rounded: "sans-serif",
    mono: "monospace",
  },
  web: {
    sans: "Inter, system-ui, -apple-system, sans-serif",
    serif: "Georgia, serif",
    rounded: "Inter, system-ui, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
});
