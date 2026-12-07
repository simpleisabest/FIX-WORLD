"use client";

import { useEffect } from "react";

/**
 * Registers the install-only service worker.
 *
 * Android Chrome installs a site as a standalone app only when the manifest is
 * complete *and* a service worker with a fetch handler is registered; without
 * one it creates a plain browser shortcut with the address bar on top.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        /* Offline support is optional; a failed registration must not break the page. */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);
  return null;
}
