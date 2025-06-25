import { gql } from "@apollo/client";

export const START_RECORDING = gql`
  mutation StartRecording($input: StartRecordingInput!) {
    startRecording(input: $input) {
      egressId
      meetupId
      status
    }
  }
`;

export type StartRecordingInput = {
  meetupId: string;
  title: string;
};

export type StartRecordingResponse = {
  startRecording: {
    egressId?: string;
    meetupId: string;
    status: string;
  };
};
