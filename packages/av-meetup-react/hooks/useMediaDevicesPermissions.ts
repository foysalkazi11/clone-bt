import { useEffect, useState } from "react";
import { BehaviorSubject } from "rxjs";

type State = "denied" | "granted" | "prompt" | "loading";

interface MediaDevicesPermissions {
  cameraPermissionState: State;
  microphonePermissionState: State;
}

export class MediaDevicesPermissionsQuery {
  readonly permissions = new BehaviorSubject<State>("loading");
  private permissionStatus?: PermissionStatus;

  subscribe = async (name: PermissionName | "camera" | "microphone") => {
    this.permissionStatus = await navigator.permissions.query({
      name: name as PermissionName,
    });
    this.onChange();
    this.permissionStatus.addEventListener("change", this.onChange);
  };

  unsubscribe = () => {
    if (this.permissionStatus) {
      this.permissionStatus.removeEventListener("change", this.onChange);
    }
  };

  onChange = () => {
    if (this.permissionStatus) {
      this.permissions.next(this.permissionStatus.state);
    }
  };
}

export function useMediaDevicesPermissions(): MediaDevicesPermissions {
  const [cameraPermissionState, setCameraPermissionState] =
    useState<State>("loading");
  const [microphonePermissionState, setMicrophonePermissionState] =
    useState<State>("loading");

  useEffect(() => {
    const cameraPermission = new MediaDevicesPermissionsQuery();
    cameraPermission.subscribe("camera");
    const subscription = cameraPermission.permissions.subscribe({
      next: setCameraPermissionState,
    });
    setCameraPermissionState(cameraPermission.permissions.value);

    return () => {
      subscription.unsubscribe();
      cameraPermission.unsubscribe();
    };
  }, [setCameraPermissionState]);

  useEffect(() => {
    const microphonePermission = new MediaDevicesPermissionsQuery();
    microphonePermission.subscribe("microphone");
    const subscription = microphonePermission.permissions.subscribe({
      next: setMicrophonePermissionState,
    });
    setMicrophonePermissionState(microphonePermission.permissions.value);

    return () => {
      subscription.unsubscribe();
      microphonePermission.unsubscribe();
    };
  }, [setMicrophonePermissionState]);

  return { cameraPermissionState, microphonePermissionState };
}
