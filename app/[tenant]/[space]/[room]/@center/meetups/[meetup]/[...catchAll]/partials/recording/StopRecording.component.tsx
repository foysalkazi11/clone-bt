// components/StopRecording.tsx
import React from "react";
import { StopRecordingProps } from "./recording";

const StopRecording: React.FC<StopRecordingProps> = ({
  onCancel,
  onConfirmStop,
}) => {
  return (
    <div className="text-center py-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Stop recording?
      </h2>
      <p className="text-gray-600 mb-6">
        Are you sure you want to stop recording? This action cannot be undone.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirmStop}
          className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
        >
          Stop recording
        </button>
      </div>
    </div>
  );
};

export default StopRecording;
