import { memo, Fragment, useEffect } from "react";
import {
  MeetupParticipantProvider,
  useMeetup,
} from "@av-meetup-react/contexts";
import { MeetupParticipantAudio } from "@av-meetup-react/components/meetup-participant-audio";

interface MeetupAudioStreamsProps {
  volume: number;
}

export const MeetupAudioStreams: React.FC<MeetupAudioStreamsProps> = memo(
  (props) => {
    const { state } = useMeetup();
    return (
      <div id="meetup-audio-streams" style={{ display: "none" }}>
        {state.remoteParticipant.map((participant) => {
          return (
            <MeetupParticipantProvider
              key={participant.identity}
              participant={participant}
            >
              <MeetupParticipantAudio volume={props.volume} />
            </MeetupParticipantProvider>
          );
        })}
      </div>
    );
  },
);

MeetupAudioStreams.displayName = "MeetupAudioStreams";
