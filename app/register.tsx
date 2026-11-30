import { registerApi } from "@/src/services/authService";
import { authStyles } from "@/src/styles/authStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  Button,
  Card,
  Field,
  PasswordToggle,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (
      !nama.trim() ||
      !email.trim() ||
      !noHp.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert("Pendaftaran gagal", "Semua kolom formulir wajib diisi.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Kata sandi lemah",
        "Kata sandi minimal terdiri dari 6 karakter.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Tidak cocok",
        "Konfirmasi kata sandi tidak sama dengan kata sandi.",
      );
      return;
    }

    setLoading(true);
    try {
      const result = await registerApi({
        name: nama.trim(),
        email: email.trim(),
        no_hp: noHp.trim(),
        password,
        password_confirmation: confirmPassword,
      });

      Alert.alert(
        "Pendaftaran berhasil",
        `Akun atas nama ${result.user.name} sudah tersimpan. Silakan masuk untuk membuka dashboard.`,
        [{ text: "Ke login", onPress: () => router.back() }],
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mendaftarkan akun.";
      Alert.alert("Pendaftaran gagal", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={authStyles.safeArea}>
      <KeyboardAvoidingView
        style={authStyles.flexContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.backRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Kembali ke halaman login"
              disabled={loading}
              onPress={() => router.back()}
              style={authStyles.backButton}
            >
              <Ionicons name="arrow-back" size={15} color={palette.ink} />
              <AppText style={authStyles.backText}>Kembali</AppText>
            </Pressable>
            <AppText variant="label" style={authStyles.stepText}>
              Pendaftaran / 01
            </AppText>
          </View>

          <View style={authStyles.hero}>
            <View style={authStyles.heroTopRow}>
              <View style={authStyles.heroBrandRow}>
                <View style={authStyles.heroBrandMark}>
                  <AppText style={authStyles.heroBrandMarkText}>R</AppText>
                </View>
                <View>
                  <AppText variant="label" color={palette.paper}>
                    Risfiatul / Mobile 2
                  </AppText>
                  <AppText
                    variant="mono"
                    color={palette.paperDeep}
                    style={authStyles.heroKicker}
                  >
                    Toko & operasional
                  </AppText>
                </View>
              </View>
              <AppText variant="label" color={palette.accentSoft}>
                2320007
              </AppText>
            </View>

            <AppText variant="display" style={authStyles.heroTitle}>
              Mulai dari{"\n"}akun yang rapi.
            </AppText>
            <AppText style={authStyles.heroSubtitle}>
              Lengkapi identitas Anda. Setelah akun dibuat, seluruh data toko
              bisa dikelola dari satu dashboard.
            </AppText>

            <View style={authStyles.heroRule} />
            <View style={authStyles.heroMetaRow}>
              <AppText variant="mono" style={authStyles.heroMeta}>
                Data akun
              </AppText>
              <AppText variant="mono" style={authStyles.heroMetaRight}>
                Aman & terenkripsi
              </AppText>
            </View>
          </View>

          <View style={authStyles.formWrap}>
            <Card style={{ gap: 18 }}>
              <View style={authStyles.formHeader}>
                <AppText variant="label" color={palette.accent}>
                  Akun baru
                </AppText>
                <AppText variant="title" style={authStyles.formTitle}>
                  Buat akun.
                </AppText>
                <AppText variant="subtitle" style={authStyles.formSubtitle}>
                  Isi data dengan benar. Email dan nomor HP akan dipakai untuk
                  kebutuhan operasional toko.
                </AppText>
              </View>

              <View style={authStyles.fieldStack}>
                <Field
                  label="Nama lengkap"
                  icon="person-outline"
                  placeholder="Contoh: Risfiatul Adawiyah"
                  editable={!loading}
                  value={nama}
                  onChangeText={setNama}
                />
                <Field
                  label="Alamat email"
                  icon="mail-outline"
                  placeholder="nama@kampus.ac.id"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  value={email}
                  onChangeText={setEmail}
                />
                <Field
                  label="Nomor HP / WhatsApp"
                  icon="call-outline"
                  placeholder="Contoh: 081234567890"
                  keyboardType="phone-pad"
                  editable={!loading}
                  value={noHp}
                  onChangeText={setNoHp}
                />
                <Field
                  label="Kata sandi"
                  icon="lock-closed-outline"
                  placeholder="Minimal 6 karakter"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  editable={!loading}
                  value={password}
                  onChangeText={setPassword}
                  rightAccessory={
                    <PasswordToggle
                      visible={showPassword}
                      onPress={() => setShowPassword((current) => !current)}
                    />
                  }
                />
                <Field
                  label="Konfirmasi kata sandi"
                  icon="checkmark-circle-outline"
                  placeholder="Ulangi kata sandi"
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                  editable={!loading}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  rightAccessory={
                    <PasswordToggle
                      visible={showConfirm}
                      onPress={() => setShowConfirm((current) => !current)}
                    />
                  }
                />
              </View>

              <View style={authStyles.actionStack}>
                <Button
                  label="Buat akun"
                  iconRight="checkmark"
                  loading={loading}
                  onPress={handleRegister}
                />

                <View style={authStyles.linkRow}>
                  <AppText variant="caption" style={authStyles.linkCopy}>
                    Sudah memiliki akun? Kembali ke halaman masuk.
                  </AppText>
                  <AppText
                    style={authStyles.linkAction}
                    onPress={() => router.back()}
                    suppressHighlighting
                  >
                    Masuk
                  </AppText>
                </View>
              </View>

              <View style={authStyles.noteRow}>
                <Ionicons
                  name="lock-closed-outline"
                  size={14}
                  color={palette.forest}
                />
                <AppText variant="caption" style={authStyles.noteText}>
                  Kata sandi disimpan dalam bentuk hash dan tidak pernah
                  dikirim kembali ke aplikasi.
                </AppText>
              </View>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
