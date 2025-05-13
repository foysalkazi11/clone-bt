import { RemoteParticipant, Track } from "livekit-client";
import { useMeetupActions, useMeetupState } from "@av-meetup-react/contexts";
import { useCallback, useEffect } from "react";
import {
  AudioControlActions,
  AudioControlEvent,
  MeetupDataStreamEventsDataChannelPayload,
} from "@av-meetup-react/types";

export function useMuteControl(participants: RemoteParticipant[]) {
  const actions = useMeetupActions();
  const state = useMeetupState();

  const onAudioControlEvent = useCallback(
    (event: MeetupDataStreamEventsDataChannelPayload<AudioControlEvent>) => {
      switch (event.payload.action) {
        case AudioControlActions.Mute:
          actions.disableMicrophone();
          break;
        case AudioControlActions.Unmute:
          actions.enableMicrophone();
      }
    },
    [actions],
  );

  useEffect(() => {
    const observer = state.dataChannel.on("audio-control");
    console.log("muteAll useEffect");
    const subscription = observer.subscribe({
      next: onAudioControlEvent,
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [state.dataChannel, onAudioControlEvent]);

  const muteAll = () => {
    console.log("muteAll emitDataMessage ");
    actions.emitDataMessage("audio-control", {
      action: AudioControlActions.Mute,
    });
  };

  const muteAllExceptSpeaker = () => {
    console.log("muteAllExceptSpeaker() called");
    // Identify the speaker (participant with the highest audio level)
    const speaker = participants.length
      ? participants.reduce(
          (prev, curr) => (prev.audioLevel > curr.audioLevel ? prev : curr),
          participants[0],
        )
      : null;

    if (!speaker) return; // Avoid unnecessary operations

    // Filter out the speaker
    const participantsToMute = participants.filter(
      (p) => p.sid !== speaker.sid,
    );

    // Mute all except the speaker
    participantsToMute.forEach((participant) => {
      actions.emitDataMessage(
        "audio-control",
        {
          action: AudioControlActions.Mute,
        },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
        },
      );
    });

    console.log("Muted all except", speaker.name, speaker.identity);
  };

  const unmuteAll = () => {
    console.log("unmuteAll emitDataMessage ");
    actions.emitDataMessage("audio-control", {
      action: AudioControlActions.Unmute,
    });
  };

  const mute = (participantId: string) => {
    console.log("mute emitDataMessage");
    const participant = participants.find((p) => p.sid === participantId);
    if (participant) {
      actions.emitDataMessage(
        "audio-control",
        {
          action: AudioControlActions.Mute,
        },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
        },
      );
    }
  };

  const unmute = (participantId: string) => {
    console.log("unmute");

    const participant = participants.find((p) => p.sid === participantId);
    if (participant) {
      actions.emitDataMessage(
        "audio-control",
        {
          action: AudioControlActions.Unmute,
        },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
        },
      );
    }
  };

  return { muteAll, muteAllExceptSpeaker, unmuteAll, mute, unmute };
}
