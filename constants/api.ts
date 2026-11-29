const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!configuredApiUrl) {
  throw new Error("Missing EXPO_PUBLIC_API_URL. Configure it in my-app/.env.");
}

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, "");

export const apiUrl = (path: string) =>
  `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
