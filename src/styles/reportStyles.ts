import { StyleSheet } from "react-native";

import { fonts, palette, space } from "@/src/theme";

export const reportStyles = StyleSheet.create({
  heroCard: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
    gap: space.sm,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.sm,
  },
  heroCopy: {
    flex: 1,
    gap: 3,
  },
  heroLabel: {
    color: palette.paperDeep,
  },
  heroAmount: {
    fontFamily: fonts.display,
    fontSize: 33,
    lineHeight: 37,
    letterSpacing: -0.9,
    color: palette.surface,
  },
  heroMeta: {
    color: palette.paperDeep,
    fontSize: 11.5,
    lineHeight: 16,
  },
  chartWrap: {
    marginTop: space.xs,
    paddingTop: space.sm,
    borderTopWidth: 1,
    borderTopColor: "rgba(251, 248, 240, 0.18)",
    gap: space.xs,
  },
  chartRow: {
    height: 104,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 6,
  },
  chartColumn: {
    flex: 1,
    alignItems: "center",
    gap: 5,
  },
  chartTrack: {
    width: "100%",
    height: 78,
    justifyContent: "flex-end",
    backgroundColor: "rgba(251, 248, 240, 0.08)",
    borderRadius: 2,
    overflow: "hidden",
  },
  chartBar: {
    width: "100%",
    backgroundColor: palette.paperDeep,
    borderRadius: 2,
  },
  chartBarActive: {
    backgroundColor: palette.accent,
  },
  chartLabel: {
    fontFamily: fonts.mono,
    fontSize: 8,
    lineHeight: 11,
    color: palette.paperDeep,
  },
  chartCaptionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  chartCaption: {
    color: palette.paperDeep,
    fontSize: 9,
    lineHeight: 13,
    letterSpacing: 0.8,
  },
  metricsCard: {
    gap: 0,
  },
  metricsRow: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  metric: {
    flex: 1,
    gap: 3,
    paddingVertical: 5,
  },
  metricLabel: {
    fontSize: 8.5,
    lineHeight: 12,
  },
  metricValue: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "700",
    color: palette.ink,
  },
  metricDividerVertical: {
    width: 1,
    marginHorizontal: space.sm,
    backgroundColor: palette.line,
  },
  metricDividerHorizontal: {
    height: 1,
    marginVertical: space.sm,
    backgroundColor: palette.line,
  },
  listCard: {
    padding: 0,
    overflow: "hidden",
  },
  productRow: {
    gap: 7,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
  },
  productRowLast: {
    borderBottomWidth: 0,
  },
  productTop: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: space.xs,
  },
  rank: {
    width: 24,
    fontFamily: fonts.mono,
    fontSize: 9.5,
    lineHeight: 13,
    color: palette.accent,
  },
  productName: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: "700",
    color: palette.ink,
  },
  productRevenue: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    lineHeight: 14,
    color: palette.ink,
  },
  productMeta: {
    paddingLeft: 32,
    fontSize: 10.5,
    lineHeight: 14,
  },
  progressTrack: {
    height: 5,
    marginLeft: 32,
    backgroundColor: palette.paperDeep,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: palette.forest,
    borderRadius: 2,
  },
  insightCard: {
    backgroundColor: palette.paperDeep,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space.sm,
  },
  insightCopy: {
    flex: 1,
    gap: 3,
  },
  insightTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
    color: palette.ink,
  },
});
