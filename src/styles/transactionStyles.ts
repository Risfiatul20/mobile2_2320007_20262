import { StyleSheet } from "react-native";

import { fonts, palette, space } from "@/src/theme";

export const transactionStyles = StyleSheet.create({
  cartCard: {
    backgroundColor: palette.surface,
    borderLeftWidth: 6,
    borderLeftColor: palette.accent,
    gap: space.sm,
  },
  cartTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  cartTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "700",
    color: palette.ink,
  },
  cartAmount: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 34,
    letterSpacing: -0.7,
    color: palette.ink,
  },
  cartHint: {
    maxWidth: 280,
  },
  cartActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    marginTop: 2,
  },
  statsCard: {
    gap: 0,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  stat: {
    flex: 1,
    gap: 3,
  },
  statDivider: {
    width: 1,
    marginHorizontal: space.sm,
    backgroundColor: palette.line,
  },
  statLabel: {
    fontSize: 8.5,
    lineHeight: 12,
  },
  statValue: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "700",
    color: palette.ink,
  },
  listCard: {
    padding: 0,
    overflow: "hidden",
  },
  transactionRow: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
  },
  transactionRowLast: {
    borderBottomWidth: 0,
  },
  transactionRowPressed: {
    backgroundColor: palette.accentSoft,
  },
  transactionCopy: {
    flex: 1,
    gap: 2,
  },
  transactionId: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    lineHeight: 15,
    color: palette.ink,
  },
  transactionMeta: {
    fontSize: 10.5,
    lineHeight: 14,
  },
  transactionRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  transactionTotal: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    lineHeight: 15,
    color: palette.ink,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 15,
  },
});
