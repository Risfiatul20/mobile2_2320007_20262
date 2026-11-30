import { getStorageImageUrl } from "@/src/config/api";
import {
  clearAuthSession,
  fetchProfileApi,
  getAuthSession,
  logoutApi,
  updatePasswordApi,
  updateProfileApi,
  updateStoredUser,
  uploadProfilePhotoApi,
  UserData,
} from "@/src/services/authService";
import { profileStyles } from "@/src/styles/profileStyles";
import { palette } from "@/src/theme";
import {
  AppText,
  BrandBar,
  Button,
  Card,
  Field,
  IconTile,
  Page,
  PageHeader,
  PasswordToggle,
  SegmentedControl,
  Tag,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
} from "react-native";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

type ProfileTab = "profil" | "password";

export default function ProfilScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<ProfileTab>("profil");

  // Form update profil
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Form ganti kata sandi
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  // Upload foto & logout
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [loadingLogout, setLoadingLogout] = useState(false);

  const fillProfileForm = (nextUser: UserData) => {
    setUser(nextUser);
    setName(nextUser.name || "");
    setEmail(nextUser.email || "");
    setNoHp(nextUser.no_hp || "");
  };

  useFocusEffect(
    useCallback(() => {
      let active = true;

      getAuthSession().then(async (session) => {
        if (!session || !active) return;
        fillProfileForm(session.user);

        try {
          const fresh = await fetchProfileApi(session.token);
          if (active && fresh.user) {
            fillProfileForm(fresh.user);
            await updateStoredUser(fresh.user);
          }
        } catch {
          // Offline: tetap pakai cache lokal
        }
      });

      return () => {
        active = false;
      };
    }, []),
  );

  const handlePickPhoto = async (source: "camera" | "gallery") => {
    try {
      if (source === "camera") {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin kamera ditolak",
            "Aktifkan izin kamera pada pengaturan HP.",
          );
          return;
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin galeri ditolak",
            "Aktifkan izin galeri pada pengaturan HP.",
          );
          return;
        }
      }

      const pickerOptions: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      };

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(pickerOptions)
          : await ImagePicker.launchImageLibraryAsync(pickerOptions);

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const asset = result.assets[0];
      if (asset.fileSize && asset.fileSize > MAX_PHOTO_BYTES) {
        Alert.alert(
          "Ukuran foto terlalu besar",
          "Ukuran maksimal foto adalah 5 MB.",
        );
        return;
      }

      const session = await getAuthSession();
      if (!session?.token) {
        Alert.alert("Sesi habis", "Silakan login kembali.");
        router.replace("/login");
        return;
      }

      setUploadingPhoto(true);
      const res = await uploadProfilePhotoApi(session.token, {
        uri: asset.uri,
        fileName: asset.fileName,
        mimeType: asset.mimeType,
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert(
        "Berhasil",
        res.message || "Foto profil berhasil diperbarui.",
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal mengunggah foto profil.";
      Alert.alert("Upload foto gagal", message);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!name.trim() || !email.trim() || !noHp.trim()) {
      Alert.alert("Input belum lengkap", "Semua field wajib diisi.");
      return;
    }

    setSavingProfile(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updateProfileApi(session.token, {
        name: name.trim(),
        email: email.trim(),
        no_hp: noHp.trim(),
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert("Berhasil", res.message || "Profil berhasil diperbarui.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal memperbarui profil.";
      Alert.alert("Update profil gagal", message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Input belum lengkap", "Semua field wajib diisi.");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Kata sandi lemah", "Minimal 6 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Tidak cocok", "Konfirmasi kata sandi tidak sama.");
      return;
    }

    setSavingPassword(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updatePasswordApi(session.token, {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      Alert.alert("Berhasil", res.message);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal ganti password.";
      Alert.alert("Ganti password gagal", message);
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    setLoadingLogout(true);
    try {
      const session = await getAuthSession();
      if (session) {
        await logoutApi(session.token);
      }
      await clearAuthSession();
      router.replace("/login");
    } catch {
      await clearAuthSession();
      router.replace("/login");
    } finally {
      setLoadingLogout(false);
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      "Keluar dari akun?",
      "Token sesi akan dihapus dari server dan perangkat ini.",
      [
        { text: "Batal", style: "cancel" },
        { text: "Keluar", style: "destructive", onPress: handleLogout },
      ],
    );
  };

  const photoUrl = getStorageImageUrl(user?.foto);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: palette.paper }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Page>
        <BrandBar right={<Tag label="Akun" tone="forest" icon="person-outline" />} />

        <PageHeader
          eyebrow="Profil / Pengaturan"
          title="Profil."
          description="Kelola identitas, foto, dan keamanan akun dari satu tempat."
          right={<Tag label="Sesi aktif" tone="forest" icon="shield-checkmark-outline" />}
        />

        <Card style={profileStyles.identityCard}>
          <View style={profileStyles.identityRow}>
            <View style={profileStyles.avatarFrame}>
              <View style={profileStyles.avatar}>
                {photoUrl ? (
                  <Image
                    source={{ uri: photoUrl }}
                    style={profileStyles.avatarImage}
                    contentFit="cover"
                    transition={180}
                  />
                ) : (
                  <Ionicons name="person" size={32} color={palette.accent} />
                )}
                {uploadingPhoto ? (
                  <View style={profileStyles.avatarOverlay}>
                    <ActivityIndicator size="small" color={palette.surface} />
                  </View>
                ) : null}
              </View>
            </View>

            <View style={profileStyles.identityCopy}>
              <AppText style={profileStyles.name}>
                {user?.name || "Memuat profil..."}
              </AppText>
              <AppText style={profileStyles.email}>{user?.email || ""}</AppText>
              {user?.no_hp ? (
                <AppText variant="caption" style={profileStyles.phone}>
                  {user.no_hp}
                </AppText>
              ) : null}
              <View style={profileStyles.identityMeta}>
                <Tag
                  label="Terautentikasi"
                  tone="forest"
                  icon="shield-checkmark-outline"
                />
              </View>
            </View>
          </View>

          <View style={profileStyles.photoActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ambil foto dari kamera"
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("camera")}
              style={({ pressed }) => [
                profileStyles.photoButton,
                pressed && profileStyles.photoButtonPressed,
              ]}
            >
              <Ionicons name="camera-outline" size={16} color={palette.ink} />
              <AppText style={profileStyles.photoButtonText}>Kamera</AppText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Pilih foto dari galeri"
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("gallery")}
              style={({ pressed }) => [
                profileStyles.photoButton,
                pressed && profileStyles.photoButtonPressed,
              ]}
            >
              <Ionicons name="images-outline" size={16} color={palette.ink} />
              <AppText style={profileStyles.photoButtonText}>Galeri</AppText>
            </Pressable>
          </View>

          <View style={profileStyles.hintRow}>
            <Ionicons name="information-circle-outline" size={14} color={palette.muted} />
            <AppText variant="caption" style={profileStyles.hintText}>
              JPG, PNG, atau WebP. Maksimal 5 MB, otomatis dipotong persegi dan
              dikonversi ke WebP oleh server.
            </AppText>
          </View>
        </Card>

        <SegmentedControl
          value={activeTab}
          onChange={setActiveTab}
          options={[
            { value: "profil", label: "Data profil", icon: "person-outline" },
            { value: "password", label: "Kata sandi", icon: "lock-closed-outline" },
          ]}
        />

        {activeTab === "profil" ? (
          <Card style={profileStyles.formCard}>
            <View>
              <AppText variant="label" color={palette.accent}>
                Identitas akun
              </AppText>
              <AppText variant="heading" style={{ marginTop: 2 }}>
                Data profil.
              </AppText>
            </View>

            <View style={profileStyles.formStack}>
              <Field
                label="Nama lengkap"
                icon="person-outline"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChangeText={setName}
                editable={!savingProfile}
              />
              <Field
                label="Alamat email"
                icon="mail-outline"
                placeholder="email@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!savingProfile}
              />
              <Field
                label="Nomor HP / WhatsApp"
                icon="call-outline"
                placeholder="08xxxxxxxxxx"
                value={noHp}
                onChangeText={setNoHp}
                keyboardType="phone-pad"
                editable={!savingProfile}
              />
            </View>

            <Button
              label="Simpan perubahan"
              iconLeft="checkmark-circle-outline"
              loading={savingProfile}
              onPress={handleSaveProfile}
            />
            <View style={profileStyles.formFooter}>
              <Ionicons name="mail-outline" size={13} color={palette.muted} />
              <AppText variant="caption" style={profileStyles.formFooterText}>
                Email dipakai untuk login. Pastikan tetap aktif dan mudah diingat.
              </AppText>
            </View>
          </Card>
        ) : (
          <Card style={profileStyles.formCard}>
            <View>
              <AppText variant="label" color={palette.accent}>
                Keamanan akun
              </AppText>
              <AppText variant="heading" style={{ marginTop: 2 }}>
                Ganti kata sandi.
              </AppText>
            </View>

            <View style={profileStyles.formStack}>
              <Field
                label="Kata sandi saat ini"
                icon="lock-closed-outline"
                placeholder="Masukkan kata sandi lama"
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry={!showCurrent}
                autoCapitalize="none"
                editable={!savingPassword}
                rightAccessory={
                  <PasswordToggle
                    visible={showCurrent}
                    onPress={() => setShowCurrent((current) => !current)}
                  />
                }
              />
              <Field
                label="Kata sandi baru"
                icon="key-outline"
                placeholder="Minimal 6 karakter"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={!showNew}
                autoCapitalize="none"
                editable={!savingPassword}
                rightAccessory={
                  <PasswordToggle
                    visible={showNew}
                    onPress={() => setShowNew((current) => !current)}
                  />
                }
              />
              <Field
                label="Konfirmasi kata sandi baru"
                icon="checkmark-circle-outline"
                placeholder="Ulangi kata sandi baru"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirm}
                autoCapitalize="none"
                editable={!savingPassword}
                rightAccessory={
                  <PasswordToggle
                    visible={showConfirm}
                    onPress={() => setShowConfirm((current) => !current)}
                  />
                }
              />
            </View>

            <Button
              label="Ganti kata sandi"
              iconLeft="shield-checkmark-outline"
              loading={savingPassword}
              onPress={handleSavePassword}
            />
            <View style={profileStyles.formFooter}>
              <Ionicons name="key-outline" size={13} color={palette.muted} />
              <AppText variant="caption" style={profileStyles.formFooterText}>
                Gunakan kombinasi yang tidak dipakai di layanan lain.
              </AppText>
            </View>
          </Card>
        )}

        <Card style={profileStyles.sessionCard}>
          <IconTile icon="phone-portrait-outline" tone="forest" size={20} />
          <View style={profileStyles.sessionCopy}>
            <AppText style={profileStyles.sessionTitle}>Perangkat ini</AppText>
            <AppText variant="caption">
              Sesi login aktif. Logout akan menghapus token dari server.
            </AppText>
          </View>
          <Tag label="Aktif" tone="forest" />
        </Card>

        <View style={profileStyles.logoutStack}>
          <Button
            label="Keluar dari akun"
            variant="danger"
            iconLeft="log-out-outline"
            loading={loadingLogout}
            onPress={confirmLogout}
          />
          <AppText
            variant="caption"
            align="center"
            style={profileStyles.logoutHint}
          >
            Anda akan kembali ke halaman login setelah keluar.
          </AppText>
        </View>
      </Page>
    </KeyboardAvoidingView>
  );
}
