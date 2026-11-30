import {
  demoReport,
  demoTransactions,
  formatCompactRupiah,
  formatRupiah,
} from "@/src/data/demo";
import { transactionStyles } from "@/src/styles/transactionStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  BrandBar,
  Button,
  Card,
  Page,
  PageHeader,
  SectionHeader,
  Tag,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Pressable, View } from "react-native";

const methodTone = {
  QRIS: "forest",
  Tunai: "gold",
  Transfer: "accent",
} as const;

export default function TransaksiScreen() {
  const openReceipt = (id: string, total: number, method: string) => {
    Alert.alert(
      `Nota ${id}`,
      `Total ${formatRupiah(total)}\nMetode ${method}\n\nDetail nota dan cetak struk akan dihubungkan pada modul transaksi.`,
    );
  };

  return (
    <Page>
      <BrandBar right={<Tag label="Kasir" tone="forest" icon="storefront-outline" />} />

      <PageHeader
        eyebrow="Kasir / Hari ini"
        title="Transaksi."
        description="Keranjang, pembayaran, dan riwayat nota dalam satu alur."
        right={<Tag label="Shift pagi" tone="gold" icon="time-outline" />}
      />

      <Card style={transactionStyles.cartCard}>
        <View style={transactionStyles.cartTopRow}>
          <View>
            <AppText style={transactionStyles.cartTitle}>Keranjang aktif</AppText>
            <AppText variant="caption">Belum ada item dipilih</AppText>
          </View>
          <Tag label="0 item" tone="neutral" />
        </View>

        <AppText style={transactionStyles.cartAmount}>Rp 0</AppText>
        <AppText variant="caption" style={transactionStyles.cartHint}>
          Pilih produk dari katalog untuk mulai menghitung belanja pelanggan.
          Total akan muncul di sini sebelum pembayaran.
        </AppText>

        <View style={transactionStyles.cartActions}>
          <Button
            label="Buka katalog produk"
            iconLeft="cube-outline"
            size="sm"
            fullWidth={false}
            onPress={() => router.push("/(tabs)/produk")}
          />
        </View>

        <View style={transactionStyles.infoRow}>
          <Ionicons name="shield-checkmark-outline" size={14} color={palette.forest} />
          <AppText variant="caption" style={transactionStyles.infoText}>
            Setiap nota akan mendapat ID unik dan tercatat pada laporan harian.
          </AppText>
        </View>
      </Card>

      <Card style={transactionStyles.statsCard}>
        <View style={transactionStyles.statsRow}>
          <View style={transactionStyles.stat}>
            <AppText variant="label" style={transactionStyles.statLabel}>
              Nota hari ini
            </AppText>
            <AppText style={transactionStyles.statValue}>
              {demoReport.transactionCount}
            </AppText>
          </View>
          <View style={transactionStyles.statDivider} />
          <View style={transactionStyles.stat}>
            <AppText variant="label" style={transactionStyles.statLabel}>
              Omzet
            </AppText>
            <AppText style={transactionStyles.statValue}>
              {formatCompactRupiah(demoReport.revenue)}
            </AppText>
          </View>
          <View style={transactionStyles.statDivider} />
          <View style={transactionStyles.stat}>
            <AppText variant="label" style={transactionStyles.statLabel}>
              Rata-rata
            </AppText>
            <AppText style={transactionStyles.statValue}>
              {formatCompactRupiah(demoReport.averageTicket)}
            </AppText>
          </View>
        </View>
      </Card>

      <SectionHeader
        index="01"
        title="Riwayat nota"
        description="Nota terakhir yang tercatat pada shift ini."
        action={<AppText variant="label">{demoTransactions.length} nota</AppText>}
      />

      <Card style={transactionStyles.listCard}>
        {demoTransactions.map((item, index) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={`Buka nota ${item.id}`}
            onPress={() => openReceipt(item.id, item.total, item.method)}
            style={({ pressed }) => [
              transactionStyles.transactionRow,
              index === demoTransactions.length - 1 &&
                transactionStyles.transactionRowLast,
              pressed && transactionStyles.transactionRowPressed,
            ]}
          >
            <View
              style={{
                width: 3,
                alignSelf: "stretch",
                borderRadius: 2,
                backgroundColor:
                  item.method === "QRIS"
                    ? palette.forest
                    : item.method === "Tunai"
                      ? palette.gold
                      : palette.accent,
              }}
            />
            <View style={transactionStyles.transactionCopy}>
              <AppText style={transactionStyles.transactionId}>{item.id}</AppText>
              <AppText variant="caption" style={transactionStyles.transactionMeta}>
                {item.time} / {item.items} item
              </AppText>
            </View>
            <View style={transactionStyles.transactionRight}>
              <AppText style={transactionStyles.transactionTotal}>
                {formatRupiah(item.total)}
              </AppText>
              <Tag label={item.method} tone={methodTone[item.method]} />
            </View>
          </Pressable>
        ))}
      </Card>

      <Card tone="paper" style={{ gap: 6 }}>
        <AppText variant="label" color={palette.forest}>
          Kontrol kasir
        </AppText>
        <AppText variant="caption">
          Sebelum menutup shift, cocokkan total tunai fisik dengan ringkasan
          pembayaran. Selisih akan ditandai pada laporan.
        </AppText>
      </Card>
    </Page>
  );
}
