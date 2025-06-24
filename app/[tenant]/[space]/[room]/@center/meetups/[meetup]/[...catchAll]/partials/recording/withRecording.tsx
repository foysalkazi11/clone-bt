import React from "react";
import { RecordingProvider } from "./RecordingProvider.component";

export const withRecording = <P extends object>(
  Component: React.ComponentType<P>,
): React.FC<P> => {
  const WithRecording: React.FC<P> = (props) => {
    return (
      <RecordingProvider>
        <Component {...props} />
      </RecordingProvider>
    );
  };
  WithRecording.displayName = `withRecording(${
    Component.displayName || Component.name || "Component"
  })`;
  return WithRecording;
};
