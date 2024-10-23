'use client'

import { useMediaDevices } from './use-media-devices';

type DeviceInfo = Omit<MediaDeviceInfo, 'toJSON'>;

export interface AvailableAudioOutputDevices {
  audioOutputDevices: DeviceInfo[];
}

export function useAudioOutputDevices(): AvailableAudioOutputDevices {
  const availableAudioOutputDevices = useMediaDevices({ kind: 'audiooutput' });

  return {
    audioOutputDevices: availableAudioOutputDevices,
  };
}
