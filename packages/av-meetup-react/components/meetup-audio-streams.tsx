import { memo, Fragment } from "react";
import {
  MeetupParticipantProvider,
  useMeetup,
} from "@av-meetup-react/contexts";
import { MeetupParticipantAudio } from "@av-meetup-react/components/meetup-participant-audio";
export const MeetupAudioStreams = memo(() => {
  const { state } = useMeetup();

  return (
    <Fragment>
      {state.remoteParticipant.map((participant) => {
        return (
          <MeetupParticipantProvider
            key={participant.identity}
            participant={participant}
          >
            <MeetupParticipantAudio />
          </MeetupParticipantProvider>
        );
      })}
    </Fragment>
  );
});

MeetupAudioStreams.displayName = "MeetupAudioStreams";
