import { Fragment, type HTMLProps, memo } from "react";
import {
  useMeetupParticipant,
  useMeetupState,
} from "@av-meetup-react/contexts";
import { AudioTrackView } from "@av-meetup-react/components/audio-media-stream";

type AudioProps = HTMLProps<HTMLAudioElement>;

interface Props extends Pick<AudioProps, "autoPlay" | "playsInline" | "muted"> {
  volume?: number;
}

export const MeetupParticipantAudio = memo((props: Props) => {
  const { state } = useMeetupParticipant();
  const meetupState = useMeetupState();

  return (
    <Fragment>
      {!state.isLocal &&
        state.isAudioEnabled &&
        meetupState.isSpeakerEnabled && (
          <AudioTrackView
            id={state.identity}
            audioTrack={state.audioTrack}
            style={{ display: "none" }}
            muted={props.muted ?? false}
            autoPlay={props.autoPlay}
            playsInline={props.playsInline}
            volume={props.volume}
          />
        )}
    </Fragment>
  );
});

MeetupParticipantAudio.displayName = "MeetupParticipantAudio";
