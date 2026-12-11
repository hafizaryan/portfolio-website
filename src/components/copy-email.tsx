"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export function CopyEmail({ email }: { email: string }) {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={t("copyEmail")}
        title={status === "copied" ? t("copied") : t("copyEmail")}
        className="group absolute right-0 top-0 inline-flex size-9 cursor-pointer items-center justify-center rounded-control text-xs transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <i className={status === "copied" ? "fa-solid fa-check" : "fa-regular fa-copy rotate-12 transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-0 group-focus-visible:rotate-0 motion-reduce:transition-none"} aria-hidden="true" />
      </button>
      <span role="status" className={status === "error" ? "absolute left-0 top-full mt-1 text-xs" : "sr-only"}>
        {status === "copied" ? t("copied") : status === "error" ? t("copyError") : ""}
      </span>
    </>
  );
}
