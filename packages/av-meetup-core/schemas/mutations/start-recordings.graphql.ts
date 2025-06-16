import { gql } from "@apollo/client";

export const START_RECORDING = gql`
  mutation StartRecording($meetupId: String!) {
    startRecording(input: { meetupId: $meetupId }) {
      egressId
      meetupId
      status
    }
  }
`;

export type StartRecordingArgs = {
  meetupId: string;
};

export type StartRecordingResponse = {
  startRecording: {
    egressId?: string;
    meetupId: string;
    status: string;
  };
};
