import { Platform } from "react-native";

/**
 * iOS Simulator: http://localhost:4000
 * Android Emulator: http://10.0.2.2:4000
 * Teléfono físico: http://TU_IP_LAN:4000 (misma WiFi)
 */
export function getBaseUrl() {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl) return envUrl;

  if (Platform.OS === "android") return "http://10.0.2.2:4000";
  return "http://localhost:4000";
}
