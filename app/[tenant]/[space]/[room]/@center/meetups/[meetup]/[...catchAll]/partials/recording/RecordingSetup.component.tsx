// components/RecordingSetup.tsx
import React, { useState, useEffect } from "react";
import { RecordingData, RecordingType } from "./recording";
import { useMeetupContext } from "context/Meetup.context";

interface RecordingSetupProps {
  onClose: () => void;
  onStartRecording: (data: RecordingData) => void;
}

const RecordingSetup: React.FC<RecordingSetupProps> = ({
  onClose,
  onStartRecording,
}) => {
  const [recordingType, setRecordingType] = useState<RecordingType>("screen");
  const [recordingName, setRecordingName] = useState<string>("");
  const { currentMeetups } = useMeetupContext();

  useEffect(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
    const timeStr = now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setRecordingName(
      `${currentMeetups.currentMeetup?.title || "New Record"} - ${dateStr}, ${timeStr}`,
    );
  }, [currentMeetups.currentMeetup?.title]);

  const handleStartRecording = (): void => {
    onStartRecording({ recordingType, recordingName });
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Recording</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          ×
        </button>
      </div>

      {/* Recording Options */}
      {/* <div className="mb-6">
        <p className="text-gray-600 mb-4">Select what you want to record:</p>

        <div className="space-y-3">
          <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="recordingType"
              value="screen"
              checked={recordingType === "screen"}
              onChange={(e) =>
                setRecordingType(e.target.value as RecordingType)
              }
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-3 text-gray-700">
              Record everything on the screen
            </span>
          </label>

          <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="recordingType"
              value="tab"
              checked={recordingType === "tab"}
              onChange={(e) =>
                setRecordingType(e.target.value as RecordingType)
              }
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-3 text-gray-700">Record only this tab</span>
          </label>
        </div>
      </div> */}

      {/* Recording Name */}
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-medium mb-2">
          Recording Name
        </label>
        <input
          type="text"
          value={recordingName}
          onChange={(e) => setRecordingName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter recording name"
        />
      </div>

      {/* Ready to Record */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
          <span className="text-gray-600">Ready to record</span>
        </div>
        <span className="text-gray-400 font-mono">00:00:00</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStartRecording();
          }}
          className="flex-1 px-4 py-2 bg-primary hover:bg-primary text-white rounded-lg font-medium transition-colors flex items-center justify-center"
        >
          <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
          Start Recording
        </button>
      </div>
    </>
  );
};

export default RecordingSetup;
