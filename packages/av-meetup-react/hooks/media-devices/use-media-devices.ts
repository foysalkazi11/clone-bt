"use client";

import * as React from "react";
import { createMediaDeviceObserver } from "@av-meetup-react/utility";
import { useObservableState } from "./use-observable-state";

export function useMediaDevices({
  kind,
  onError,
}: {
  kind: MediaDeviceKind;
  onError?: (e: Error) => void;
}) {
  const deviceObserver = React.useMemo(
    () => createMediaDeviceObserver(kind, onError),
    [kind, onError],
  );
  return useObservableState(deviceObserver, [] as MediaDeviceInfo[]);
}
