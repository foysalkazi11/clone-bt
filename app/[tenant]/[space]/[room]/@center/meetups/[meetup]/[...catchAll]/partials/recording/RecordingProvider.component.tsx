import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";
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
  isOpenModal: boolean;
  setIsOpenModal: (state: boolean) => void;
  startRecordingConfirmation: boolean;
  confirmStartRecording: () => void;
}

// 1. Create the context
const RecordingContext = createContext<UseRecordingReturn | undefined>(
  undefined,
);

// 2. Provider component
export const RecordingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [modalState, setModalState] = useState<ModalState>("closed");
  const [recordingData, setRecordingData] = useState<RecordingData | null>(
    null,
  );
  const [timer, setTimer] = useState<string>("00:00:00");
  const [isOpenModal, setIsOpenModal] = useState(false);
  const { state, actions, service } = useMeetup();
  const { meetup, space } = useParams();
  const [startRecordingConfirmation, setStartRecordingConfirmation] =
    useState(false);
  const { currentMeetups } = useMeetupContext();
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(meetup as string),
    [currentMeetups, meetup],
  );

  // Timer effect
  const prevModalState = useRef<ModalState>(modalState);
  const elapsedSecondsRef = useRef<number>(0);
  useEffect(() => {
    let interval: NodeJS.Timeout;
    // Reset and start timer only when transitioning from 'setup' to 'recording'
    if (prevModalState.current === "setup" && modalState === "recording") {
      elapsedSecondsRef.current = 0;
      setTimer("00:00:00");
    }
    // Start or keep timer running in 'recording' or 'stop' state
    if (modalState === "recording" || modalState === "stop") {
      interval = setInterval(() => {
        elapsedSecondsRef.current++;
        const seconds = elapsedSecondsRef.current;
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        setTimer(
          `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`,
        );
      }, 1000);
    }
    prevModalState.current = modalState;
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
  }, [service, meetup]);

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
    if (modalState === "closed") {
      setModalState("setup");
    }

    setIsOpenModal(true);
  }, [modalState]);

  const closeModal = useCallback((): void => {
    setModalState("closed");
    setRecordingData(null);
    setTimer("00:00:00");
    setIsOpenModal(false);
    elapsedSecondsRef.current = 0; // Reset elapsed seconds on close
  }, []);

  const startRecording = useCallback(
    (data: RecordingData): void => {
      setRecordingData(data);
      setModalState("recording");
      setTimer("00:00:00");
      setIsOpenModal(false);
      setStartRecordingConfirmation(true);
      // Add your actual recording start logic here
      handleStartRecording();
      console.log("Starting recording:", data);
    },
    [handleStartRecording],
  );

  const showStopConfirmation = useCallback((): void => {
    setModalState("stop");
    setIsOpenModal(true);
  }, []);

  const cancelStopRecording = useCallback((): void => {
    setModalState("recording");
    setIsOpenModal(false);
  }, []);

  const confirmStopRecording = useCallback((): void => {
    // Add your actual recording stop logic here
    handleStopRecording();
    console.log("Recording stopped:", recordingData);
    closeModal();
    setIsOpenModal(false);
  }, [recordingData, closeModal, handleStopRecording]);

  const confirmStartRecording = useCallback((): void => {
    // Add your actual recording stop logic here

    console.log("Recording started:", recordingData);
    setStartRecordingConfirmation(false);
    setIsOpenModal(false);
  }, [recordingData]);

  // Memoize to avoid unnecessary re-renders

  return (
    <RecordingContext.Provider
      value={{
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
        isOpenModal,
        setIsOpenModal,
        startRecordingConfirmation,
        confirmStartRecording,
      }}
    >
      {children}
    </RecordingContext.Provider>
  );
};

// 3. Custom hook to use the context
export const useRecordingContext = () => {
  const context = useContext(RecordingContext);
  if (!context) {
    throw new Error(
      "useRecordingContext must be used within a RecordingProvider",
    );
  }
  return context;
};
