import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/src/components/ui";
import { palette, space } from "@/src/theme";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Tidak ditemukan" }} />
      <View style={styles.container}>
        <AppText variant="label" color={palette.accent}>
          404 / Halaman
        </AppText>
        <AppText variant="display" align="center">
          Meja ini{"\n"}tidak ada.
        </AppText>
        <AppText variant="subtitle" align="center">
          Tautan yang Anda buka mungkin sudah dipindahkan atau tidak pernah
          tersedia.
        </AppText>
        <Link href="/" style={styles.link}>
          <AppText variant="button" color={palette.surface}>
            Kembali ke beranda
          </AppText>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    padding: space.xl,
    backgroundColor: palette.paper,
  },
  link: {
    marginTop: space.md,
    paddingHorizontal: space.lg,
    paddingVertical: 14,
    backgroundColor: palette.ink,
    borderRadius: 8,
  },
});
