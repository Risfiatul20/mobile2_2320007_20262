import { StyleSheet } from "react-native";

import { fonts, palette, radius, space } from "@/src/theme";

export const productStyles = StyleSheet.create({
  summaryCard: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.sm,
  },
  summaryCopy: {
    flex: 1,
    gap: 3,
  },
  summaryLabel: {
    color: palette.paperDeep,
  },
  summaryAmount: {
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 35,
    letterSpacing: -0.8,
    color: palette.surface,
  },
  summaryMeta: {
    marginTop: 4,
    color: palette.paperDeep,
    fontSize: 11.5,
    lineHeight: 16,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  filterChip: {
    minHeight: 32,
    justifyContent: "center",
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: radius.xs,
    backgroundColor: palette.surface,
  },
  filterChipActive: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
  },
  filterText: {
    fontFamily: fonts.mono,
    fontSize: 8.5,
    lineHeight: 11,
    letterSpacing: 0.7,
    color: palette.muted,
  },
  filterTextActive: {
    color: palette.surface,
  },
  resultText: {
    color: palette.muted,
  },
  listCard: {
    padding: 0,
    overflow: "hidden",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    minHeight: 76,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
  },
  productRowLast: {
    borderBottomWidth: 0,
  },
  productRowPressed: {
    backgroundColor: palette.accentSoft,
  },
  productCopy: {
    flex: 1,
    gap: 2,
  },
  productName: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "700",
    color: palette.ink,
  },
  productMeta: {
    fontSize: 11,
    lineHeight: 15,
  },
  productRight: {
    alignItems: "flex-end",
    gap: 5,
  },
  productPrice: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    lineHeight: 15,
    color: palette.ink,
  },
  productStock: {
    fontFamily: fonts.mono,
    fontSize: 9,
    lineHeight: 12,
    letterSpacing: 0.25,
    color: palette.muted,
  },
  emptyCard: {
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
    paddingVertical: space.xl,
    backgroundColor: palette.surfaceAlt,
    borderStyle: "dashed",
  },
  emptyTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    fontWeight: "700",
    color: palette.ink,
  },
});
