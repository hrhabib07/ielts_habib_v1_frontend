import apiClient from "@/src/lib/api-client";

const SW_PATH = "/sw.js";
const STORAGE_KEY = "gamlish.push.subscribed";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    output[i] = raw.charCodeAt(i);
  }
  return output;
}

export function isWebPushSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export async function getPushPermission(): Promise<NotificationPermission | "unsupported"> {
  if (!isWebPushSupported()) return "unsupported";
  return Notification.permission;
}

async function fetchVapidPublicKey(): Promise<string> {
  const res = await apiClient.get<{ data: { publicKey: string } }>("/push/vapid-public-key");
  const key = res.data?.data?.publicKey;
  if (!key) {
    throw new Error("VAPID public key missing");
  }
  return key;
}

export async function registerGamlishServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!isWebPushSupported()) return null;
  return navigator.serviceWorker.register(SW_PATH, { scope: "/" });
}

/**
 * Request permission, subscribe with free VAPID, and store endpoint on the API.
 * Returns a short status string for UI.
 */
export async function enableWebPushReminders(): Promise<
  "subscribed" | "denied" | "unsupported" | "error"
> {
  if (!isWebPushSupported()) return "unsupported";

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return "denied";

    const registration = await registerGamlishServiceWorker();
    if (!registration) return "unsupported";

    await navigator.serviceWorker.ready;

    const publicKey = await fetchVapidPublicKey();
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      });
    }

    const json = subscription.toJSON();
    if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
      return "error";
    }

    await apiClient.post("/push/subscribe", {
      endpoint: json.endpoint,
      keys: {
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
      },
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }

    return "subscribed";
  } catch {
    return "error";
  }
}

export async function disableWebPushReminders(): Promise<boolean> {
  if (!isWebPushSupported()) return false;
  try {
    const registration = await navigator.serviceWorker.getRegistration(SW_PATH);
    const subscription = await registration?.pushManager.getSubscription();
    if (subscription) {
      const endpoint = subscription.endpoint;
      await subscription.unsubscribe();
      try {
        await apiClient.post("/push/unsubscribe", { endpoint });
      } catch {
        /* local unsubscribe still counts */
      }
    }
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    return true;
  } catch {
    return false;
  }
}

export function hasLocalPushOptIn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
