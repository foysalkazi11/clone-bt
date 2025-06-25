// components/StopRecording.tsx
import React from "react";
import { StartMeetingConfirmationProps, StopRecordingProps } from "./recording";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faRecordVinyl } from "@fortawesome/pro-solid-svg-icons";

const RecordingStartConfirmation: React.FC<StartMeetingConfirmationProps> = ({
  onCancel,
}) => {
  return (
    <div className="text-center py-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        <Icon icon={faRecordVinyl} color="rgb(239 68 68/1)" className="mr-2" />{" "}
        Recording Started
      </h2>
      <p className="text-gray-600 mb-6">
        This meeting will be recorded. You will get notification when recording
        is ready. It will also appear space Stream shortly after the meeting
        end.
      </p>
      <div className="flex justify-center gap-3">
        <button
          onClick={onCancel}
          className="flex items-center justify-center w-40 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        {/* <button
          onClick={onConfirmStop}
          className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
        >
          Stop recording
        </button> */}
      </div>
    </div>
  );
};

export default RecordingStartConfirmation;
