'use client'

import { useMediaDevices } from './use-media-devices';

type DeviceInfo = Omit<MediaDeviceInfo, 'toJSON'>;

export interface AvailableVideoDevices {
  videoInputDevices: DeviceInfo[];
}

export function useVideoInputDevices(): AvailableVideoDevices {
  const availableVideoInputDevices = useMediaDevices({ kind: 'videoinput' });

  return {
    videoInputDevices: availableVideoInputDevices,
  };
}
