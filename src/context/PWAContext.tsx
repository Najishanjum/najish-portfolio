import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

declare global {
  interface Window {
    __naPwaDeferredPrompt?: BeforeInstallPromptEvent | null;
  }
}

// Capture early beforeinstallprompt events even before React hydrates
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    window.__naPwaDeferredPrompt = e as BeforeInstallPromptEvent;
  });
}

function detectStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function detectIOS(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  const isAppleMobile = /iPhone|iPad|iPod/i.test(ua);
  const isIPadOS =
    window.navigator.platform === "MacIntel" &&
    window.navigator.maxTouchPoints > 1;
  return (isAppleMobile || isIPadOS) && !(window as unknown as { MSStream?: unknown }).MSStream;
}

interface PWAContextValue {
  canInstall: boolean;
  hasNativePrompt: boolean;
  isIOS: boolean;
  isStandalone: boolean;
  showIOSGuide: boolean;
  setShowIOSGuide: (open: boolean) => void;
  needRefresh: boolean;
  promptInstall: () => Promise<void>;
  updateApp: () => void;
  dismissUpdate: () => void;
}

const PWAContext = createContext<PWAContextValue | undefined>(undefined);

export const PWAProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() =>
      typeof window !== "undefined"
        ? window.__naPwaDeferredPrompt ?? null
        : null
    );
  const [isStandalone, setIsStandalone] = useState<boolean>(detectStandalone);
  const [isIOS] = useState<boolean>(detectIOS);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(
    null
  );
  const [needRefresh, setNeedRefresh] = useState(false);

  // Install prompt & standalone lifecycle listeners
  useEffect(() => {
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvt = e as BeforeInstallPromptEvent;
      window.__naPwaDeferredPrompt = promptEvt;
      setDeferredPrompt(promptEvt);
    };

    const onAppInstalled = () => {
      window.__naPwaDeferredPrompt = null;
      setDeferredPrompt(null);
      setIsStandalone(true);
      setShowIOSGuide(false);
    };

    const standaloneMql = window.matchMedia("(display-mode: standalone)");
    const onDisplayModeChange = () => {
      setIsStandalone(detectStandalone());
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    standaloneMql.addEventListener("change", onDisplayModeChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      standaloneMql.removeEventListener("change", onDisplayModeChange);
    };
  }, []);

  // Service worker registration & deployment update detection
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator) ||
      !import.meta.env.PROD
    ) {
      return;
    }

    let refreshing = false;
    let registrationRef: ServiceWorkerRegistration | undefined;

    const onControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener(
      "controllerchange",
      onControllerChange
    );

    const trackWaiting = (worker: ServiceWorker | null) => {
      if (!worker) return;
      setWaitingWorker(worker);
      setNeedRefresh(true);
    };

    const registerSW = async () => {
      try {
        const reg = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });
        registrationRef = reg;

        if (reg.waiting && navigator.serviceWorker.controller) {
          trackWaiting(reg.waiting);
        }

        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              trackWaiting(newWorker);
            }
          });
        });
      } catch {
        // Keep app functional if SW registration fails
      }
    };

    if (document.readyState === "complete") {
      void registerSW();
    } else {
      window.addEventListener("load", registerSW, { once: true });
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && registrationRef) {
        void registrationRef.update().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        onControllerChange
      );
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("load", registerSW);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (isStandalone) return;

    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        window.__naPwaDeferredPrompt = null;
        setDeferredPrompt(null);
      }
      return;
    }

    if (isIOS) {
      setShowIOSGuide(true);
    }
  }, [deferredPrompt, isIOS, isStandalone]);

  const updateApp = useCallback(() => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
    } else {
      window.location.reload();
    }
    setNeedRefresh(false);
  }, [waitingWorker]);

  const dismissUpdate = useCallback(() => {
    setNeedRefresh(false);
  }, []);

  const hasNativePrompt = Boolean(deferredPrompt);
  const canInstall = !isStandalone && (hasNativePrompt || isIOS);

  return (
    <PWAContext.Provider
      value={{
        canInstall,
        hasNativePrompt,
        isIOS,
        isStandalone,
        showIOSGuide,
        setShowIOSGuide,
        needRefresh,
        promptInstall,
        updateApp,
        dismissUpdate,
      }}
    >
      {children}
    </PWAContext.Provider>
  );
};

export function usePWA(): PWAContextValue {
  const ctx = useContext(PWAContext);
  if (!ctx) {
    throw new Error("usePWA must be used within a PWAProvider");
  }
  return ctx;
}
