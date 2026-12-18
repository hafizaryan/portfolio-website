"use client";

import { useEffect } from "react";
import { SITE_ORIGIN } from "@/lib/site";

export function GithubIoRedirect() {
  useEffect(() => {
    const { hostname, pathname, search, hash } = window.location;
    if (hostname === "hafizaryan.github.io") {
      window.location.replace(SITE_ORIGIN + pathname + search + hash);
    }
  }, []);

  return null;
}
