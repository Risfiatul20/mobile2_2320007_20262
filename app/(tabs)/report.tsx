import {
  demoReport,
  formatCompactRupiah,
  formatRupiah,
} from "@/src/data/demo";
import { reportStyles } from "@/src/styles/reportStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  BrandBar,
  Card,
  Page,
  PageHeader,
  SectionHeader,
  Tag,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export default function ReportScreen() {
  const peak = Math.max(...demoReport.weekly.map((item) => item.value));
  const topRevenue = Math.max(
    ...demoReport.topProducts.map((item) => item.revenue),
  );

  return (
    <Page>
      <BrandBar right={<Tag label="Laporan" tone="accent" icon="bar-chart-outline" />} />

      <PageHeader
        eyebrow="Laporan / Minggu ini"
        title="Laporan."
        description="Angka yang membantu Anda mengambil keputusan, bukan sekadar grafik."
        right={<Tag label="7 hari" tone="neutral" icon="calendar-outline" />}
      />

      <Card tone="ink" style={reportStyles.heroCard}>
        <View style={reportStyles.heroTopRow}>
          <View style={reportStyles.heroCopy}>
            <AppText variant="label" style={reportStyles.heroLabel}>
              Omzet minggu ini
            </AppText>
            <AppText style={reportStyles.heroAmount}>
              {formatRupiah(demoReport.revenue)}
            </AppText>
            <AppText style={reportStyles.heroMeta}>
              Naik 12,4% dibanding minggu sebelumnya.
            </AppText>
          </View>
          <Tag label="+12,4%" tone="forest" />
        </View>

        <View style={reportStyles.chartWrap}>
          <View style={reportStyles.chartRow}>
            {demoReport.weekly.map((item) => {
              const active = item.value === peak;
              return (
                <View key={item.day} style={reportStyles.chartColumn}>
                  <View style={reportStyles.chartTrack}>
                    <View
                      style={[
                        reportStyles.chartBar,
                        active && reportStyles.chartBarActive,
                        { height: Math.max(8, (item.value / 100) * 78) },
                      ]}
                    />
                  </View>
                  <AppText style={reportStyles.chartLabel}>{item.day}</AppText>
                </View>
              );
            })}
          </View>
          <View style={reportStyles.chartCaptionRow}>
            <AppText style={reportStyles.chartCaption}>Senin — Minggu</AppText>
            <AppText style={reportStyles.chartCaption}>Puncak: Jumat</AppText>
          </View>
        </View>
      </Card>

      <SectionHeader
        index="01"
        title="Angka kunci"
        description="Empat metrik utama yang perlu dipantau."
      />

      <Card style={reportStyles.metricsCard}>
        <View style={reportStyles.metricsRow}>
          <View style={reportStyles.metric}>
            <AppText variant="label" style={reportStyles.metricLabel}>
              Transaksi
            </AppText>
            <AppText style={reportStyles.metricValue}>
              {demoReport.transactionCount} nota
            </AppText>
          </View>
          <View style={reportStyles.metricDividerVertical} />
          <View style={reportStyles.metric}>
            <AppText variant="label" style={reportStyles.metricLabel}>
              Rata-rata nota
            </AppText>
            <AppText style={reportStyles.metricValue}>
              {formatCompactRupiah(demoReport.averageTicket)}
            </AppText>
          </View>
        </View>

        <View style={reportStyles.metricDividerHorizontal} />

        <View style={reportStyles.metricsRow}>
          <View style={reportStyles.metric}>
            <AppText variant="label" style={reportStyles.metricLabel}>
              Laba kotor
            </AppText>
            <AppText style={reportStyles.metricValue}>
              {formatCompactRupiah(demoReport.grossProfit)}
            </AppText>
          </View>
          <View style={reportStyles.metricDividerVertical} />
          <View style={reportStyles.metric}>
            <AppText variant="label" style={reportStyles.metricLabel}>
              Margin
            </AppText>
            <AppText style={reportStyles.metricValue}>
              {demoReport.margin}%
            </AppText>
          </View>
        </View>
      </Card>

      <SectionHeader
        index="02"
        title="Produk terlaris"
        description="Kontribusi omzet dari masing-masing produk."
        action={<AppText variant="label">Top 3</AppText>}
      />

      <Card style={reportStyles.listCard}>
        {demoReport.topProducts.map((item, index) => (
          <View
            key={item.name}
            style={[
              reportStyles.productRow,
              index === demoReport.topProducts.length - 1 &&
                reportStyles.productRowLast,
            ]}
          >
            <View style={reportStyles.productTop}>
              <AppText style={reportStyles.rank}>
                {String(index + 1).padStart(2, "0")}
              </AppText>
              <AppText style={reportStyles.productName}>{item.name}</AppText>
              <AppText style={reportStyles.productRevenue}>
                {formatCompactRupiah(item.revenue)}
              </AppText>
            </View>
            <AppText variant="caption" style={reportStyles.productMeta}>
              {item.sold} terjual
            </AppText>
            <View style={reportStyles.progressTrack}>
              <View
                style={[
                  reportStyles.progressFill,
                  { width: `${Math.max(12, (item.revenue / topRevenue) * 100)}%` },
                ]}
              />
            </View>
          </View>
        ))}
      </Card>

      <Card style={reportStyles.insightCard}>
        <Ionicons name="bulb-outline" size={19} color={palette.forest} />
        <View style={reportStyles.insightCopy}>
          <AppText style={reportStyles.insightTitle}>Catatan untuk Anda</AppText>
          <AppText variant="caption">
            Jumat menjadi hari paling ramai. Siapkan stok minyak goreng dan
            beras sebelum akhir pekan.
          </AppText>
        </View>
      </Card>
    </Page>
  );
}
