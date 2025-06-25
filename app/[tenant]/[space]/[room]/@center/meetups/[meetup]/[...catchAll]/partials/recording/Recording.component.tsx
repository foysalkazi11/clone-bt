// components/ImprovedRecordingDemo.tsx
"use client";

import React from "react";
import RecordingInProgress from "./RecordingInProgress.component";
import RecordingSetup from "./RecordingSetup.component";
import StopRecording from "./StopRecording.component";
import { useRecordingContext } from "./RecordingProvider.component";
import SimpleModal from "@atomic/molecules/Modal/SimpleModal.component";
import RecordingStartConfirmation from "./RecordingStartConfirmation.componen";

const Recording: React.FC = () => {
  const {
    modalState,
    recordingData,
    timer,
    closeModal,
    startRecording,
    showStopConfirmation,
    cancelStopRecording,
    confirmStopRecording,
    isOpenModal,
    setIsOpenModal,
    startRecordingConfirmation,
    confirmStartRecording,
  } = useRecordingContext();

  const renderModalContent = (): React.ReactNode => {
    switch (modalState) {
      case "setup":
        return (
          <RecordingSetup
            onClose={closeModal}
            onStartRecording={startRecording}
          />
        );
      case "recording":
        return (
          <RecordingInProgress
            recordingName={recordingData?.recordingName || "Unknown Recording"}
            onStopRecording={showStopConfirmation}
            timer={timer}
          />
        );
      case "stop":
        return (
          <StopRecording
            onCancel={cancelStopRecording}
            onConfirmStop={confirmStopRecording}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <SimpleModal
        isOpen={isOpenModal}
        onClose={() =>
          modalState === "stop" ? () => {} : setIsOpenModal(false)
        }
        isBackdropCloseModal={false}
      >
        {renderModalContent()}
      </SimpleModal>
      <SimpleModal
        isOpen={startRecordingConfirmation}
        onClose={() => {}}
        isBackdropCloseModal={false}
      >
        <RecordingStartConfirmation onCancel={confirmStartRecording} />
      </SimpleModal>
    </>
  );
};

export default Recording;
