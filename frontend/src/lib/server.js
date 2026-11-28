// Where is the CYBERSIGIL server?
//  - desktop app / `npm run dev` / Docker UI : same origin, nothing to configure
//  - Android app                             : the UI is inside the APK, the server is your PC / home
//                                              server / VPS, so its address (and optional key) is saved here
const K = "cybersigil:server";

export const isNative = () => !!(typeof window !== "undefined" && window.Capacitor?.isNativePlatform?.());

export function getServer() {
  try {
    return JSON.parse(localStorage.getItem(K) || "{}") || {};
  } catch {
    return {};
  }
}
export function setServer({ url = "", key = "" }) {
  const clean = url.trim().replace(/\/+$/, "");
  localStorage.setItem(K, JSON.stringify({ url: clean, key: key.trim() }));
}
export const clearServer = () => localStorage.removeItem(K);

export const apiBase = () => getServer().url || import.meta.env.VITE_API_BASE || "";
export const apiKey = () => getServer().key || "";
export const withKey = (url) => {
  const k = apiKey();
  return k ? `${url}${url.includes("?") ? "&" : "?"}k=${encodeURIComponent(k)}` : url;
};
// UI and server on one machine (desktop app, dev server): safe to mirror the library to the server
export const isSameOriginLocal = () =>
  !apiBase() && typeof location !== "undefined" && ["127.0.0.1", "localhost"].includes(location.hostname) && !isNative();

export async function probe(url, key = "", timeout = 4000) {
  const base = url.trim().replace(/\/+$/, "");
  const res = await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error(`Server answered HTTP ${res.status}`);
  const h = await res.json();
  if (!h.ok) throw new Error("That address is not a CYBERSIGIL server");
  if (h.auth) {
    const r2 = await fetch(`${base}/api/offline?k=${encodeURIComponent(key)}`, { signal: AbortSignal.timeout(timeout) });
    if (r2.status === 401) throw new Error("This server needs an access key (or the key is wrong)");
  }
  return h;
}
