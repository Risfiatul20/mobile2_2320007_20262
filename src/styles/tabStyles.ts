import { StyleSheet } from "react-native";

import { fonts, palette, radius } from "@/src/theme";

export const tabNavColors = {
  active: palette.accent,
  inactive: palette.muted,
  headerBg: palette.surface,
  headerTint: palette.ink,
  surface: palette.surface,
  border: palette.line,
};

export const tabStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: palette.surface,
    borderTopWidth: 1.5,
    borderTopColor: palette.ink,
    shadowColor: palette.ink,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 0,
    elevation: 8,
  },
  tabBarItem: {
    paddingTop: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  tabBarLabel: {
    fontFamily: fonts.mono,
    fontSize: 8,
    lineHeight: 11,
    letterSpacing: 0.55,
    textTransform: "uppercase",
    marginTop: 2,
  },
  iconContainer: {
    width: 30,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.xs,
    borderWidth: 1,
    borderColor: "transparent",
  },
  iconContainerActive: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.accent,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
    gap: 16,
  },
});
