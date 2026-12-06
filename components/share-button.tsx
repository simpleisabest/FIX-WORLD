"use client";

import { useEffect, useRef, useState } from "react";

type ShareButtonProps = {
  label: string;
  copied: string;
  failed: string;
  title: string;
};

function legacyCopy(text: string): boolean {
  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Always-visible share control for the header. Installed PWAs have no address
 * bar, so this is the only way to hand the current page to someone else.
 * Uses the native share sheet when available and falls back to copying the URL.
 */
export function ShareButton({ label, copied, failed, title }: ShareButtonProps) {
  const [toast, setToast] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2400);
  };

  const share = async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: document.title || title, url });
        return;
      } catch (error) {
        if ((error as DOMException)?.name === "AbortError") return;
      }
    }
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
      else if (!legacyCopy(url)) throw new Error("clipboard unavailable");
      flash(copied);
    } catch {
      if (legacyCopy(url)) flash(copied);
      else flash(failed);
    }
  };

  return (
    <>
      <button type="button" className="share-button" onClick={share} aria-label={label} title={label}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 10.5 15.4 6.5M8.6 13.5 15.4 17.5" />
        </svg>
      </button>
      <span className={toast ? "share-toast is-visible" : "share-toast"} role="status" aria-live="polite">
        {toast}
      </span>
    </>
  );
}
