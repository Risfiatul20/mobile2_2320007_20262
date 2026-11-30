import { Platform, StyleSheet } from "react-native";

export const palette = {
  paper: "#F1ECDF",
  paperDeep: "#E7DFCE",
  surface: "#FBF8F0",
  surfaceAlt: "#F7F1E4",
  ink: "#1B1E19",
  inkSoft: "#3D423A",
  muted: "#71746A",
  line: "#CEC6B5",
  lineStrong: "#1B1E19",
  accent: "#C24B2C",
  accentPressed: "#9F3A20",
  accentSoft: "#F3DED4",
  forest: "#244B3B",
  forestSoft: "#DCE7DD",
  gold: "#C89537",
  goldSoft: "#F1E3C2",
  danger: "#9D3030",
  dangerSoft: "#F2DADA",
  white: "#FFFFFF",
} as const;

export const fonts = {
  display: Platform.select({
    ios: "Georgia",
    android: "serif",
    default: "Georgia",
  }),
  body: Platform.select({
    ios: "Avenir Next",
    android: "sans-serif",
    default: "System",
  }),
  bodyMedium: Platform.select({
    ios: "Avenir Next",
    android: "sans-serif-medium",
    default: "System",
  }),
  mono: "SpaceMono",
};

export const space = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 36,
} as const;

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const hardShadow = {
  borderWidth: 1.5,
  borderColor: palette.ink,
  shadowColor: palette.ink,
  shadowOffset: { width: 3, height: 3 },
  shadowOpacity: 1,
  shadowRadius: 0,
  elevation: 3,
} as const;

export const softShadow = {
  borderWidth: 1,
  borderColor: palette.line,
  shadowColor: palette.ink,
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 16,
  elevation: 2,
} as const;

export const textStyles = StyleSheet.create({
  display: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1.2,
    color: palette.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
    color: palette.ink,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.3,
    color: palette.ink,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: palette.muted,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: palette.inkSoft,
  },
  bodyStrong: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    color: palette.ink,
  },
  label: {
    fontFamily: fonts.mono,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: palette.muted,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 12,
    lineHeight: 18,
    color: palette.inkSoft,
  },
  caption: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    color: palette.muted,
  },
  button: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  number: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -1,
    color: palette.ink,
  },
});
