'use client'

import { useMediaDevices } from './use-media-devices';

type DeviceInfo = Omit<MediaDeviceInfo, 'toJSON'>;

export interface AvailableAudioInputDevices {
  audioInputDevices: DeviceInfo[];
}

export function useAudioInputDevices(): AvailableAudioInputDevices {
  const availableAudioInputDevices = useMediaDevices({ kind: 'audioinput' });

  return {
    audioInputDevices: availableAudioInputDevices,
  };
}
