// src/components/ServiceWorkerRegistrar.tsx
import { useEffect } from "react";

/**
 * Registers the service worker so the app can be installed as a PWA
 * and serve its static shell offline once cached.
 *
 * Registration is intentionally skipped outside production builds to keep
 * local development and the Playwright test suite free of stale caches.
 */
export default function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (!import.meta.env.PROD) {
      return;
    }
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    const register = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js");
        console.log("[PWA] Service worker registered:", registration.scope);
      } catch (err) {
        console.error("[PWA] Service worker registration failed:", err);
      }
    };

    void register();
  }, []);

  return null;
}