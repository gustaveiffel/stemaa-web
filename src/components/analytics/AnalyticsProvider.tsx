"use client";

import posthog from "posthog-js";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/*
 * NEXT_PUBLIC_* values are inlined at build time (static export): they must be
 * present when `next build` runs — see .env.production. Setting them only in
 * wrangler.toml [vars] has no effect on the client bundle.
 */
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;
const POSTHOG_UI_HOST = "https://eu.posthog.com";

const isAnalyticsConfigured = Boolean(POSTHOG_KEY && POSTHOG_HOST);

let isInitialized = false;

function initAnalytics(): boolean {
  if (!isAnalyticsConfigured) return false;
  if (isInitialized) return true;
  posthog.init(POSTHOG_KEY as string, {
    api_host: POSTHOG_HOST,
    ui_host: POSTHOG_UI_HOST,
    cookieless_mode: "always",
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    defaults: "2025-05-24",
  });
  isInitialized = true;
  return true;
}

function usePageviews(): void {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!initAnalytics() || !pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    posthog.capture("$pageview", { $current_url: window.location.href });
  }, [pathname]);
}

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  usePageviews();
  return <>{children}</>;
}
