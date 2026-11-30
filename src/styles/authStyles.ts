import { StyleSheet } from "react-native";

import { fonts, palette, radius, space } from "@/src/theme";

export const authStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  flexContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: space.lg,
    paddingBottom: space.xxl,
  },
  hero: {
    marginHorizontal: -space.lg,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    paddingBottom: 54,
    backgroundColor: palette.ink,
    overflow: "hidden",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  heroBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  heroBrandMark: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.accent,
    borderWidth: 1.5,
    borderColor: palette.paper,
    transform: [{ rotate: "-3deg" }],
  },
  heroBrandMarkText: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 31,
    color: palette.surface,
  },
  heroKicker: {
    color: palette.paperDeep,
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 1.2,
  },
  heroTitle: {
    marginTop: space.xl,
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1.1,
    color: palette.surface,
  },
  heroSubtitle: {
    maxWidth: 310,
    marginTop: space.sm,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: palette.paperDeep,
  },
  heroRule: {
    height: 1,
    marginTop: space.lg,
    backgroundColor: "rgba(251, 248, 240, 0.22)",
  },
  heroMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: space.sm,
  },
  heroMeta: {
    color: palette.paperDeep,
    fontSize: 9,
    lineHeight: 13,
    letterSpacing: 0.8,
  },
  heroMetaRight: {
    color: palette.accentSoft,
    fontSize: 9,
    lineHeight: 13,
    letterSpacing: 0.8,
  },
  formWrap: {
    marginTop: -28,
    gap: space.md,
  },
  formHeader: {
    gap: 4,
  },
  formEyebrow: {
    color: palette.accent,
  },
  formTitle: {
    marginTop: 2,
  },
  formSubtitle: {
    maxWidth: 300,
  },
  fieldStack: {
    gap: space.sm,
    marginTop: space.xs,
  },
  actionStack: {
    gap: space.sm,
    marginTop: space.xs,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    marginVertical: 2,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: palette.line,
  },
  dividerText: {
    fontSize: 9,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    paddingTop: space.xs,
  },
  linkCopy: {
    flex: 1,
  },
  linkAction: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
    color: palette.accent,
    textDecorationLine: "underline",
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space.xs,
    paddingTop: space.xs,
  },
  noteText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 17,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: space.xs,
    paddingBottom: space.sm,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: radius.xs,
    paddingHorizontal: 9,
    paddingVertical: 7,
    backgroundColor: palette.surface,
  },
  backText: {
    fontFamily: fonts.mono,
    fontSize: 9,
    lineHeight: 12,
    letterSpacing: 0.8,
    color: palette.ink,
  },
  stepText: {
    color: palette.muted,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.paper,
  },
  loadingMark: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.accent,
    borderWidth: 1.5,
    borderColor: palette.ink,
    transform: [{ rotate: "-3deg" }],
    marginBottom: space.md,
  },
  loadingText: {
    color: palette.muted,
    fontSize: 9,
    letterSpacing: 1.2,
  },
});
