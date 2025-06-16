import { gql } from "@apollo/client";

export const STOP_RECORDING = gql`
  mutation StopRecording($meetupId: String!) {
    stopRecording(input: { meetupId: $meetupId }) {
      success
      message
    }
  }
`;

export type StopRecordingArgs = {
  meetupId: string;
};

export type StopRecordingResponse = {
  stopRecording: {
    success: boolean;
    message: string;
  };
};
