"use client";

import Script from "next/script";

const AGENT_TOKEN =
  process.env.NEXT_PUBLIC_ZENSIA_AGENT_TOKEN?.trim() || "";

export function ZensiaWidget() {
  if (!AGENT_TOKEN) {
    return null;
  }

  return (
    <Script
      id="ki-zensia-widget"
      src="https://app.zensia.si/widget.js"
      data-agent-token={AGENT_TOKEN}
      strategy="afterInteractive"
    />
  );
}
