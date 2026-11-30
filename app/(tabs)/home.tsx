import {
  fetchProfileApi,
  getAuthSession,
  updateStoredUser,
  UserData,
} from "@/src/services/authService";
import { demoReport, formatCompactRupiah, formatRupiah } from "@/src/data/demo";
import { homeStyles } from "@/src/styles/homeStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  BrandBar,
  Card,
  IconTile,
  Page,
  PageHeader,
  SectionHeader,
  Tag,
  type IconName,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Pressable, View } from "react-native";

type SyncState = "loading" | "online" | "cache";

const quickActions: {
  index: string;
  title: string;
  caption: string;
  icon: IconName;
  route: string;
}[] = [
  {
    index: "01",
    title: "Katalog produk",
    caption: "Stok, harga, dan kategori barang",
    icon: "cube-outline",
    route: "/(tabs)/produk",
  },
  {
    index: "02",
    title: "Kasir & transaksi",
    caption: "Keranjang aktif dan riwayat nota",
    icon: "cart-outline",
    route: "/(tabs)/transaksi",
  },
  {
    index: "03",
    title: "Laporan penjualan",
    caption: "Omzet, margin, dan produk terlaris",
    icon: "stats-chart-outline",
    route: "/(tabs)/report",
  },
  {
    index: "04",
    title: "Profil & keamanan",
    caption: "Data akun, foto, dan kata sandi",
    icon: "person-outline",
    route: "/(tabs)/profil",
  },
];

const moduleActions: {
  title: string;
  caption: string;
  icon: IconName;
  tone: "accent" | "forest" | "gold" | "neutral";
}[] = [
  {
    title: "Pelanggan",
    caption: "Riwayat belanja",
    icon: "people-outline",
    tone: "accent",
  },
  {
    title: "Supplier",
    caption: "Data pemasok",
    icon: "business-outline",
    tone: "forest",
  },
  {
    title: "Barang masuk",
    caption: "Penerimaan stok",
    icon: "download-outline",
    tone: "gold",
  },
  {
    title: "Barang keluar",
    caption: "Pengeluaran stok",
    icon: "share-outline",
    tone: "neutral",
  },
];

function getFirstWord(name?: string): string {
  return name?.trim().split(/\s+/)[0] || "Rekan";
}

export default function HomeScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [syncState, setSyncState] = useState<SyncState>("loading");

  useFocusEffect(
    useCallback(() => {
      let active = true;

      getAuthSession().then(async (session) => {
        if (!active) return;

        if (!session) {
          setSyncState("cache");
          return;
        }

        setUser(session.user);

        try {
          const fresh = await fetchProfileApi(session.token);
          if (active && fresh.user) {
            setUser(fresh.user);
            setSyncState("online");
            await updateStoredUser(fresh.user);
          }
        } catch {
          if (active) {
            setSyncState("cache");
          }
        }
      });

      return () => {
        active = false;
      };
    }, []),
  );

  const now = new Date();
  const day = now.getDate();
  const month = now
    .toLocaleDateString("id-ID", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  const dateLabel = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const statusTag =
    syncState === "online" ? (
      <Tag label="Server live" tone="forest" icon="pulse" />
    ) : syncState === "loading" ? (
      <Tag label="Sinkron" tone="neutral" icon="sync-outline" />
    ) : (
      <Tag label="Mode cache" tone="gold" icon="cloud-offline-outline" />
    );

  const handleModulePress = (title: string) => {
    Alert.alert(
      title,
      `Modul ${title} disiapkan untuk tahap berikutnya. Struktur navigasi dan desain sudah siap menerima fitur ini.`,
    );
  };

  return (
    <Page>
      <BrandBar right={statusTag} />

      <PageHeader
        eyebrow={`Beranda / ${dateLabel}`}
        title={`Halo, ${getFirstWord(user?.name)}.`}
        description="Meja kerja toko Anda sudah siap. Mulai dari ringkasan hari ini, lalu masuk ke menu yang paling sering dipakai."
        right={
          <View style={homeStyles.dateStamp}>
            <AppText style={homeStyles.dateDay}>{day}</AppText>
            <AppText style={homeStyles.dateMonth}>{month}</AppText>
          </View>
        }
      />

      <Card tone="ink" style={homeStyles.heroCard}>
        <View style={homeStyles.heroTopRow}>
          <View style={homeStyles.heroMeta}>
            <Ionicons name="receipt-outline" size={14} color={palette.paperDeep} />
            <AppText style={homeStyles.heroMetaText}>Ringkasan hari ini</AppText>
          </View>
          <AppText variant="label" color={palette.accentSoft}>
            Live
          </AppText>
        </View>

        <View>
          <AppText variant="label" color={palette.paperDeep}>
            Omzet
          </AppText>
          <AppText style={homeStyles.heroAmount}>
            {formatRupiah(demoReport.revenue)}
          </AppText>
        </View>

        <View style={homeStyles.heroStatsRow}>
          <View style={homeStyles.heroStat}>
            <AppText style={homeStyles.heroStatLabel}>Transaksi</AppText>
            <AppText style={homeStyles.heroStatValue}>
              {demoReport.transactionCount} nota
            </AppText>
          </View>
          <View style={homeStyles.heroStatDivider} />
          <View style={homeStyles.heroStat}>
            <AppText style={homeStyles.heroStatLabel}>Rata-rata nota</AppText>
            <AppText style={homeStyles.heroStatValue}>
              {formatCompactRupiah(demoReport.averageTicket)}
            </AppText>
          </View>
          <View style={homeStyles.heroStatDivider} />
          <View style={homeStyles.heroStat}>
            <AppText style={homeStyles.heroStatLabel}>Margin</AppText>
            <AppText style={homeStyles.heroStatValue}>
              {demoReport.margin}%
            </AppText>
          </View>
        </View>

        <View style={homeStyles.barRow}>
          {demoReport.weekly.map((item, index) => {
            const max = Math.max(...demoReport.weekly.map((dayItem) => dayItem.value));
            const isPeak = item.value === max;
            return (
              <View key={item.day} style={homeStyles.barItem}>
                <View style={homeStyles.barTrack}>
                  <View
                    style={[
                      homeStyles.barFill,
                      isPeak && homeStyles.barFillActive,
                      { height: Math.max(6, (item.value / 100) * 30) },
                    ]}
                  />
                </View>
                <AppText style={homeStyles.barLabel}>{item.day}</AppText>
              </View>
            );
          })}
        </View>
      </Card>

      <SectionHeader
        index="01"
        title="Akses cepat"
        description="Empat pintasan yang paling sering dibuka saat toko beroperasi."
        action={<AppText variant="label">{quickActions.length} menu</AppText>}
      />

      <Card style={homeStyles.quickCard}>
        {quickActions.map((item, index) => (
          <Pressable
            key={item.index}
            accessibilityRole="button"
            accessibilityLabel={`Buka ${item.title}`}
            onPress={() => router.push(item.route as never)}
            style={({ pressed }) => [
              homeStyles.quickRow,
              index === quickActions.length - 1 && homeStyles.quickRowLast,
              pressed && { backgroundColor: palette.accentSoft },
            ]}
          >
            <AppText style={homeStyles.quickIndex}>{item.index}</AppText>
            <View style={homeStyles.quickCopy}>
              <AppText style={homeStyles.quickTitle}>{item.title}</AppText>
              <AppText variant="caption" style={homeStyles.quickCaption}>
                {item.caption}
              </AppText>
            </View>
            <View style={homeStyles.quickArrow}>
              <Ionicons name="arrow-forward" size={15} color={palette.ink} />
            </View>
          </Pressable>
        ))}
      </Card>

      <SectionHeader
        index="02"
        title="Catatan operasional"
        description="Hal yang perlu dicek sebelum menutup toko."
      />

      <Card style={homeStyles.noteCard}>
        <View style={homeStyles.noteRow}>
          <View style={homeStyles.noteCopy}>
            <AppText style={homeStyles.noteValue}>Stok menipis</AppText>
            <AppText variant="caption">1 produk berada di bawah stok minimum.</AppText>
          </View>
          <Tag label="Perlu cek" tone="gold" />
        </View>
        <View style={homeStyles.noteRow}>
          <View style={homeStyles.noteCopy}>
            <AppText style={homeStyles.noteValue}>Koneksi backend</AppText>
            <AppText variant="caption">
              {syncState === "online"
                ? "Profil tersinkron dengan server Laravel."
                : "Data lokal dipakai sampai server dapat dihubungi."}
            </AppText>
          </View>
          <Tag
            label={syncState === "online" ? "Aktif" : "Cache"}
            tone={syncState === "online" ? "forest" : "neutral"}
          />
        </View>
        <View style={[homeStyles.noteRow, homeStyles.noteRowLast]}>
          <View style={homeStyles.noteCopy}>
            <AppText style={homeStyles.noteValue}>Sesi pengguna</AppText>
            <AppText variant="caption">
              Token aktif. Logout tersedia di halaman profil.
            </AppText>
          </View>
          <Tag label="Aman" tone="forest" />
        </View>
      </Card>

      <SectionHeader
        index="03"
        title="Modul lanjutan"
        description="Ruang untuk pelanggan, supplier, dan pergerakan stok."
      />

      <View style={homeStyles.moduleGrid}>
        {moduleActions.map((item) => (
          <Pressable
            key={item.title}
            accessibilityRole="button"
            accessibilityLabel={`Buka modul ${item.title}`}
            onPress={() => handleModulePress(item.title)}
            style={({ pressed }) => [
              homeStyles.moduleTile,
              pressed && homeStyles.moduleTilePressed,
            ]}
          >
            <View style={homeStyles.moduleTop}>
              <IconTile icon={item.icon} tone={item.tone} size={19} />
              <Ionicons name="arrow-up-outline" size={14} color={palette.muted} />
            </View>
            <View>
              <AppText style={homeStyles.moduleTitle}>{item.title}</AppText>
              <AppText variant="caption" style={homeStyles.moduleCaption}>
                {item.caption}
              </AppText>
            </View>
          </Pressable>
        ))}
      </View>
    </Page>
  );
}
