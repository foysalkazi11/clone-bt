// types/recording.ts
export type RecordingType = "screen" | "tab";
export interface RecordingData {
  recordingType: RecordingType;
  recordingName: string;
}

export type ModalState = "closed" | "setup" | "recording" | "stop";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

export interface RecordingSetupProps {
  onClose: () => void;
  onStartRecording: (data: RecordingData) => void;
}

export interface RecordingInProgressProps {
  recordingName: string;
  onStopRecording: () => void;
  timer: string;
}

export interface StopRecordingProps {
  onCancel: () => void;
  onConfirmStop: () => void;
}

export interface StartMeetingConfirmationProps {
  onCancel: () => void;
}
