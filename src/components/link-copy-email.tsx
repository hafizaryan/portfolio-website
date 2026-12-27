"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton } from "@astryxdesign/core/IconButton";

export function LinkCopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setToastMsg("Email copied");
    } catch {
      setToastMsg(email);
    }
    setShowToast(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setShowToast(false);
    }, 1800);
  };

  return (
    <>
      <span className="link-copy-btn">
        <IconButton
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          label="Copy email address"
          icon={
            <i
              className={copied ? "fa-solid fa-check" : "fa-regular fa-copy"}
              aria-hidden="true"
            />
          }
        />
      </span>
      <div
        className="link-toast"
        role="status"
        aria-live="polite"
        data-show={showToast ? "true" : "false"}
      >
        {toastMsg}
      </div>
    </>
  );
}
