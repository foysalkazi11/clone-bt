// components/RecordingInProgress.tsx
import React from "react";
import { RecordingInProgressProps } from "./recording";
import { useRecordingContext } from "./RecordingProvider.component";
const RecordingInProgress: React.FC<RecordingInProgressProps> = ({
  recordingName,
  onStopRecording,
  timer,
}) => {
  const { setIsOpenModal } = useRecordingContext();
  return (
    <div className="text-center pb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-semibold text-gray-800">Recording</h2>
        <button
          onClick={() => setIsOpenModal(false)}
          className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <div className="w-6 h-6 bg-white rounded-sm"></div>
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Recording in progress
      </h3>
      <p className="text-gray-600 mb-4">{recordingName}</p>
      <div className="text-2xl font-mono text-gray-800 mb-6">{timer}</div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onStopRecording();
        }}
        className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
      >
        Stop Recording
      </button>
    </div>
  );
};

export default RecordingInProgress;
