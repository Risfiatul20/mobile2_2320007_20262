import { loginApi, saveAuthSession } from "@/src/services/authService";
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
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        "Input belum lengkap",
        "Silakan masukkan email dan kata sandi Anda.",
      );
      return;
    }

    setLoading(true);
    try {
      const result = await loginApi({
        email: email.trim(),
        password,
      });
      await saveAuthSession(result.user, result.token);
      router.replace("/(tabs)/home");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat masuk ke akun.";
      Alert.alert("Login gagal", message);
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
                2026
              </AppText>
            </View>

            <AppText variant="display" style={authStyles.heroTitle}>
              Meja kerja{"\n"}dimulai di sini.
            </AppText>
            <AppText style={authStyles.heroSubtitle}>
              Satu pintu untuk katalog, transaksi, laporan, dan profil toko.
              Rapi sejak login, tenang sampai logout.
            </AppText>

            <View style={authStyles.heroRule} />
            <View style={authStyles.heroMetaRow}>
              <AppText variant="mono" style={authStyles.heroMeta}>
                Portal praktikum
              </AppText>
              <AppText variant="mono" style={authStyles.heroMetaRight}>
                2320007
              </AppText>
            </View>
          </View>

          <View style={authStyles.formWrap}>
            <Card style={{ gap: 18 }}>
              <View style={authStyles.formHeader}>
                <AppText variant="label" color={palette.accent}>
                  Akses akun
                </AppText>
                <AppText variant="title" style={authStyles.formTitle}>
                  Masuk ke akun.
                </AppText>
                <AppText variant="subtitle" style={authStyles.formSubtitle}>
                  Gunakan email yang sudah terdaftar untuk melanjutkan ke
                  dashboard operasional.
                </AppText>
              </View>

              <View style={authStyles.fieldStack}>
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
                  label="Kata sandi"
                  icon="lock-closed-outline"
                  placeholder="Masukkan kata sandi"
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
              </View>

              <View style={authStyles.actionStack}>
                <Button
                  label="Masuk sekarang"
                  iconRight="arrow-forward"
                  loading={loading}
                  onPress={handleLogin}
                />

                <View style={authStyles.dividerRow}>
                  <View style={authStyles.dividerLine} />
                  <AppText variant="label" style={authStyles.dividerText}>
                    atau
                  </AppText>
                  <View style={authStyles.dividerLine} />
                </View>

                <View style={authStyles.linkRow}>
                  <AppText variant="caption" style={authStyles.linkCopy}>
                    Belum punya akun? Daftar dulu agar data toko tersimpan.
                  </AppText>
                  <AppText
                    style={authStyles.linkAction}
                    onPress={() => router.push("/register")}
                    suppressHighlighting
                  >
                    Daftar
                  </AppText>
                </View>
              </View>

              <View style={authStyles.noteRow}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color={palette.forest}
                />
                <AppText variant="caption" style={authStyles.noteText}>
                  Sesi disimpan di perangkat. Logout akan menghapus token dari
                  server.
                </AppText>
              </View>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
