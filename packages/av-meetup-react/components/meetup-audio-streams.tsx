import { memo, Fragment, useEffect } from "react";
import {
  MeetupParticipantProvider,
  useMeetup,
} from "@av-meetup-react/contexts";
import { MeetupParticipantAudio } from "@av-meetup-react/components/meetup-participant-audio";

export const MeetupAudioStreams = memo(() => {
  const { state } = useMeetup();

  useEffect(() => {
    console.log("MeetupAudioStreams ==> ", state);
  }, [state]);
  return (
    <div id="meetup-audio-streams" style={{ display: "none" }}>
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
    </div>
  );
});

MeetupAudioStreams.displayName = "MeetupAudioStreams";
