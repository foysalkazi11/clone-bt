import { gql } from "@apollo/client";

export const STOP_RECORDING = gql`
  mutation StopRecording($input: StopRecordingInput!) {
    stopRecording(input: $input) {
      success
      message
    }
  }
`;

export type StopRecordingInput = {
  meetupId: string;
};

export type StopRecordingResponse = {
  stopRecording: {
    success: boolean;
    message: string;
  };
};
