// hooks/useRecording.ts
import React, { useState, useEffect, useCallback } from "react";
import { ModalState, RecordingData } from "./recording";
import { useMeetup } from "@av-meetup-react/contexts";
import { useParams } from "next/navigation";
import { useMeetupContext } from "../../../../../../../../../../context/Meetup.context";

export interface UseRecordingReturn {
  modalState: ModalState;
  recordingData: RecordingData | null;
  timer: string;
  openRecordingSetup: () => void;
  closeModal: () => void;
  startRecording: (data: RecordingData) => void;
  showStopConfirmation: () => void;
  cancelStopRecording: () => void;
  confirmStopRecording: () => void;
  setModalState: (state: ModalState) => void;
}

export const useRecording = (): UseRecordingReturn => {
  const [modalState, setModalState] = useState<ModalState>("closed");
  const [recordingData, setRecordingData] = useState<RecordingData | null>(
    null,
  );
  const [timer, setTimer] = useState<string>("00:00:00");
  const { state, actions, service } = useMeetup();
  const { meetup, space } = useParams();
  const { currentMeetups } = useMeetupContext();
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(meetup as string),
    [currentMeetups, meetup],
  );

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (modalState === "recording") {
      let seconds = 0;
      interval = setInterval(() => {
        seconds++;
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        setTimer(
          `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`,
        );
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [modalState]);

  const handleStartRecording = useCallback(() => {
    service
      ?.startRecording({
        meetupId: meetup as string,
        title: currentMeetup!.title,
      })
      .then((result) => {
        console.log("Recording started:", result.egressId);
      })
      .catch((error) => {
        console.error("Failed to start recording:", error);
      });
  }, [service, currentMeetup, meetup]);

  const handleStopRecording = useCallback(() => {
    service
      ?.stopRecording({ meetupId: meetup as string })
      .then((result) => {
        console.log("Recording stopped:", result.message);
      })
      .catch((error) => {
        console.error("Failed to stop recording:", error);
      });
  }, [service, meetup]);

  const openRecordingSetup = useCallback((): void => {
    console.log("setup called");

    setModalState("setup");
  }, []);

  const closeModal = useCallback((): void => {
    setModalState("closed");
    setRecordingData(null);
    setTimer("00:00:00");
  }, []);

  const startRecording = useCallback(
    (data: RecordingData): void => {
      setRecordingData(data);
      setModalState("recording");
      setTimer("00:00:00");
      // Add your actual recording start logic here
      handleStartRecording();
      console.log("Starting recording:", data);
    },
    [handleStartRecording],
  );

  const showStopConfirmation = useCallback((): void => {
    setModalState("stop");
  }, []);

  const cancelStopRecording = useCallback((): void => {
    setModalState("recording");
  }, []);

  const confirmStopRecording = useCallback((): void => {
    // Add your actual recording stop logic here
    handleStopRecording();
    console.log("Recording stopped:", recordingData);
    closeModal();
  }, [handleStopRecording, recordingData, closeModal]);

  console.log("useRecording", modalState);

  return {
    modalState,
    recordingData,
    timer,
    openRecordingSetup,
    closeModal,
    startRecording,
    showStopConfirmation,
    cancelStopRecording,
    confirmStopRecording,
    setModalState,
  };
};
