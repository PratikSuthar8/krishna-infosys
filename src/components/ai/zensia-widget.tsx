"use client";

import { useEffect } from "react";
import {
  canReloadWithoutFunctionality,
  hasFunctionalityConsent,
  subscribeConsent,
} from "@/lib/cookies";

const AGENT_TOKEN =
  process.env.NEXT_PUBLIC_ZENSIA_AGENT_TOKEN?.trim() || "";

const SCRIPT_ID = "ki-zensia-widget";
const SCRIPT_URL = "https://app.zensia.si/widget.js";
const LOAD_DELAY_MS = 1200;

let pendingLoad: number | null = null;
let reloading = false;

function cancelPendingLoad() {
  if (pendingLoad !== null) {
    window.clearTimeout(pendingLoad);
    pendingLoad = null;
  }
}

function initializeWidget() {
  if (
    !AGENT_TOKEN ||
    reloading ||
    !hasFunctionalityConsent() ||
    document.getElementById(SCRIPT_ID)
  ) {
    return;
  }

  const script = document.createElement("script");

  script.id = SCRIPT_ID;
  script.src = SCRIPT_URL;
  script.async = true;

  script.setAttribute("data-agent-token", AGENT_TOKEN);

  script.addEventListener(
    "error",
    () => {
      script.remove();

      console.warn(
        "The optional Zensia assistant could not be loaded."
      );
    },
    { once: true }
  );

  document.head.appendChild(script);
}

function scheduleWidget() {
  if (
    !AGENT_TOKEN ||
    pendingLoad !== null ||
    reloading ||
    document.getElementById(SCRIPT_ID)
  ) {
    return;
  }

  pendingLoad = window.setTimeout(() => {
    pendingLoad = null;

    // Recheck permission immediately before requesting
    // the third-party script.
    initializeWidget();
  }, LOAD_DELAY_MS);
}

function synchronizeWidget() {
  if (reloading) return;

  if (hasFunctionalityConsent()) {
    scheduleWidget();
    return;
  }

  cancelPendingLoad();

  const initialized = Boolean(
    document.getElementById(SCRIPT_ID)
  );

  if (!initialized) return;

  // Removing the script element alone does not unload
  // JavaScript that has already executed.
  if (canReloadWithoutFunctionality()) {
    reloading = true;
    window.location.reload();
  } else {
    console.warn(
      "Chatbot consent withdrawal could not be persisted. " +
      "Clear this site's stored data before revisiting."
    );
  }
}

export function ZensiaWidget() {
  useEffect(() => {
    if (!AGENT_TOKEN) return;

    const unsubscribe = subscribeConsent(
      synchronizeWidget
    );

    synchronizeWidget();

    return () => {
      cancelPendingLoad();
      unsubscribe();
    };
  }, []);

  return null;
}
