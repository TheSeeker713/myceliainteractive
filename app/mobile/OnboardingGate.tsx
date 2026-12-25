"use client";

import {
  startTransition,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { callMobileSafe, runMobileSafe } from "@/app/mobile/guardMobile";
import { MobileFeatureErrorBoundary } from "@/app/mobile/MobileFeatureErrorBoundary";
import {
  getOrientationPermissionState,
  requestOrientationPermission,
  type OrientationPermissionState,
} from "@/app/mobile/tiltInput";
import {
  hasSeenMotionOnboarding,
  hasTiltEnabled,
  markMotionOnboardingSeen,
  markTiltEnabled,
} from "@/app/mobile/onboardingStorage";
import "@/app/styles/mobile/onboarding-gate.css";

function subscribeNoop() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

type MotionOnboardingGateProps = {
  /** Called when tilt permission is granted (or non-iOS auto). */
  onTiltPermission: (state: OrientationPermissionState) => void;
};

function MotionOnboardingGateInner({
  onTiltPermission,
}: MotionOnboardingGateProps) {
  const isClient = useIsClient();
  const [showTiltControl, setShowTiltControl] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const state = getOrientationPermissionState();
    if (hasTiltEnabled() || state === "granted") {
      onTiltPermission("granted");
      return;
    }
    onTiltPermission(state === "unsupported" ? "unsupported" : state);
    if (state === "prompt" && !hasSeenMotionOnboarding()) {
      startTransition(() => {
        setShowTiltControl(true);
      });
    }
  }, [isClient, onTiltPermission]);

  const dismissTiltControl = useCallback(() => {
    runMobileSafe("tilt-notice-dismiss", () => {
      markMotionOnboardingSeen();
      setShowTiltControl(false);
    });
  }, []);

  const enableTilt = async () => {
    // Hard iOS 13+ requirement: requestPermission inside the gesture handler.
    const result = await requestOrientationPermission();
    if (result === "granted") {
      markTiltEnabled(true);
      onTiltPermission("granted");
    } else {
      markTiltEnabled(false);
      onTiltPermission(result);
    }
    dismissTiltControl();
  };

  if (!showTiltControl || !isClient) return null;

  return callMobileSafe(
    "tilt-notice-portal",
    () =>
      createPortal(
        <div
          className="mycelia-tilt-prompt"
          role="region"
          aria-label="Tilt motion"
        >
          <p className="mycelia-tilt-prompt-copy">
            Tilt can gently shift the background. Motion controls stay in
            Accessibility.
          </p>
          <div className="mycelia-tilt-prompt-actions">
            <button
              type="button"
              className="mycelia-onboarding-primary"
              onClick={() => {
                void enableTilt();
              }}
            >
              Enable tilt
            </button>
            <button
              type="button"
              className="mycelia-onboarding-secondary"
              onClick={dismissTiltControl}
            >
              Not now
            </button>
          </div>
        </div>,
        document.body,
      ),
    null,
  );
}

export function MotionOnboardingGate(props: MotionOnboardingGateProps) {
  return (
    <MobileFeatureErrorBoundary feature="onboarding-gate">
      <MotionOnboardingGateInner {...props} />
    </MobileFeatureErrorBoundary>
  );
}
