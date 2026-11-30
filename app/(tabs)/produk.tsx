import { demoProducts, formatCompactRupiah, formatRupiah } from "@/src/data/demo";
import { productStyles } from "@/src/styles/productStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  BrandBar,
  Card,
  Field,
  IconTile,
  Page,
  PageHeader,
  SectionHeader,
  Tag,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Alert, Pressable, View } from "react-native";

const categories = ["Semua", ...new Set(demoProducts.map((item) => item.category))];

export default function ProdukScreen() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return demoProducts.filter((item) => {
      const matchesCategory = category === "Semua" || item.category === category;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.sku.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const inventoryValue = demoProducts.reduce(
    (total, item) => total + item.stock * item.price,
    0,
  );
  const lowStockCount = demoProducts.filter(
    (item) => item.stock <= item.minimumStock,
  ).length;

  const openProduct = (name: string, sku: string, stock: number, price: number) => {
    Alert.alert(
      name,
      `SKU ${sku}\nStok tersedia: ${stock}\nHarga jual: ${formatRupiah(price)}\n\nDetail produk akan terhubung ke backend pada modul inventaris.`,
    );
  };

  return (
    <Page>
      <BrandBar right={<Tag label={`${demoProducts.length} SKU`} tone="neutral" />} />

      <PageHeader
        eyebrow="Katalog / Inventaris"
        title="Produk."
        description="Cek stok, harga, dan kategori sebelum transaksi dibuka."
        right={<Tag label="Gudang utama" tone="accent" icon="cube-outline" />}
      />

      <Card tone="ink" style={productStyles.summaryCard}>
        <View style={productStyles.summaryRow}>
          <View style={productStyles.summaryCopy}>
            <AppText variant="label" style={productStyles.summaryLabel}>
              Nilai stok tersimpan
            </AppText>
            <AppText style={productStyles.summaryAmount}>
              {formatCompactRupiah(inventoryValue)}
            </AppText>
            <AppText style={productStyles.summaryMeta}>
              Estimasi dari harga jual dan stok saat ini.
            </AppText>
          </View>
          <Tag
            label={`${lowStockCount} stok rendah`}
            tone={lowStockCount > 0 ? "gold" : "forest"}
          />
        </View>
      </Card>

      <Field
        icon="search-outline"
        placeholder="Cari nama produk atau SKU..."
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
        returnKeyType="search"
      />

      <View style={productStyles.filterRow}>
        {categories.map((item) => {
          const active = item === category;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setCategory(item)}
              style={[
                productStyles.filterChip,
                active && productStyles.filterChipActive,
              ]}
            >
              <AppText
                style={[
                  productStyles.filterText,
                  active && productStyles.filterTextActive,
                ]}
              >
                {item}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader
        index="01"
        title="Daftar produk"
        description="Urut sesuai data katalog yang tersedia."
        action={
          <AppText style={productStyles.resultText}>
            {filteredProducts.length} hasil
          </AppText>
        }
      />

      {filteredProducts.length > 0 ? (
        <Card style={productStyles.listCard}>
          {filteredProducts.map((item, index) => {
            const lowStock = item.stock <= item.minimumStock;
            const tone = lowStock
              ? "danger"
              : item.category === "Segar"
                ? "forest"
                : item.category === "Minuman"
                  ? "gold"
                  : "accent";

            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={`Buka detail ${item.name}`}
                onPress={() => openProduct(item.name, item.sku, item.stock, item.price)}
                style={({ pressed }) => [
                  productStyles.productRow,
                  index === filteredProducts.length - 1 && productStyles.productRowLast,
                  pressed && productStyles.productRowPressed,
                ]}
              >
                <IconTile icon="cube-outline" tone={tone} />
                <View style={productStyles.productCopy}>
                  <AppText style={productStyles.productName}>{item.name}</AppText>
                  <AppText variant="caption" style={productStyles.productMeta}>
                    {item.sku} / {item.category}
                  </AppText>
                  <AppText style={productStyles.productStock}>
                    {item.stock} {item.unit} tersedia
                    {lowStock ? " / di bawah minimum" : ""}
                  </AppText>
                </View>
                <View style={productStyles.productRight}>
                  <AppText style={productStyles.productPrice}>
                    {formatRupiah(item.price)}
                  </AppText>
                  <Tag
                    label={lowStock ? "Tipis" : "Aman"}
                    tone={lowStock ? "danger" : "forest"}
                  />
                </View>
              </Pressable>
            );
          })}
        </Card>
      ) : (
        <Card tone="paper" style={productStyles.emptyCard}>
          <Ionicons name="search-outline" size={26} color={palette.muted} />
          <AppText style={productStyles.emptyTitle}>Produk tidak ditemukan</AppText>
          <AppText variant="caption" align="center">
            Coba kata kunci lain atau pilih kategori yang berbeda.
          </AppText>
        </Card>
      )}
    </Page>
  );
}
