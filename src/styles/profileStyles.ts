import { StyleSheet } from "react-native";

import { fonts, palette, radius, space } from "@/src/theme";

export const profileStyles = StyleSheet.create({
  identityCard: {
    gap: space.md,
  },
  identityRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space.md,
  },
  avatarFrame: {
    padding: 4,
    backgroundColor: palette.paper,
    borderWidth: 1.5,
    borderColor: palette.ink,
    borderRadius: radius.sm,
    transform: [{ rotate: "-1.5deg" }],
  },
  avatar: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: palette.accentSoft,
    borderRadius: radius.xs,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(27, 30, 25, 0.48)",
  },
  identityCopy: {
    flex: 1,
    gap: 2,
    paddingTop: 2,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 28,
    letterSpacing: -0.4,
    color: palette.ink,
  },
  email: {
    fontSize: 12.5,
    lineHeight: 17,
    color: palette.accent,
  },
  phone: {
    fontSize: 11.5,
    lineHeight: 16,
  },
  identityMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 5,
  },
  photoActions: {
    flexDirection: "row",
    gap: space.xs,
  },
  photoButton: {
    flex: 1,
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: radius.xs,
    backgroundColor: palette.surfaceAlt,
  },
  photoButtonPressed: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.accent,
  },
  photoButtonText: {
    fontFamily: fonts.mono,
    fontSize: 8.5,
    lineHeight: 12,
    letterSpacing: 0.6,
    color: palette.ink,
  },
  hintRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  hintText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 15,
  },
  formCard: {
    gap: space.md,
  },
  formStack: {
    gap: space.sm,
  },
  formFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  formFooterText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 15,
  },
  sessionCard: {
    backgroundColor: palette.paperDeep,
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  sessionCopy: {
    flex: 1,
    gap: 2,
  },
  sessionTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "700",
    color: palette.ink,
  },
  logoutStack: {
    gap: space.sm,
  },
  logoutHint: {
    textAlign: "center",
  },
});
