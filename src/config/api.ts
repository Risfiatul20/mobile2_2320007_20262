// URL API diambil dari environment EAS / Expo.
// - Produksi : isi EXPO_PUBLIC_API_URL di eas.json dengan URL Railway + /api
// - Lokal    : otomatis memakai IP Wi-Fi di bawah saat development
const ENV_API_URL = process.env.EXPO_PUBLIC_API_URL?.trim();

const DEV_FALLBACK = "http://192.168.1.7:8000/api";
const PRODUCTION_FALLBACK =
  "https://laravel-backend-production-629a0687.up.railway.app/api";

function normalizeApiUrl(url: string): string {
  const clean = url.replace(/\/+$/, "");
  return clean.endsWith("/api") ? clean : `${clean}/api`;
}

export const API_CONFIGURED = Boolean(ENV_API_URL);

export const API_BASE_URL = normalizeApiUrl(
  ENV_API_URL || (__DEV__ ? DEV_FALLBACK : PRODUCTION_FALLBACK),
);
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PASSWORD: `${API_BASE_URL}/profile/password`,
  UPDATE_PHOTO: `${API_BASE_URL}/profile/photo`,
  LOGOUT: `${API_BASE_URL}/logout`,
};

export function getStorageImageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${API_ORIGIN}/storage/${path.replace(/^\/+/, "")}`;
}
