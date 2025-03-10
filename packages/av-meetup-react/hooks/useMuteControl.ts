import { RemoteParticipant, Track } from "livekit-client";
import { useMeetupActions, useMeetupState } from "@av-meetup-react/contexts";
import { useCallback, useEffect } from "react";
import {
  AudioControlActions,
  AudioControlEvent,
  DataChannelMessage,
} from "@av-meetup-react/types";

export function useMuteControl(participants: RemoteParticipant[]) {
  const actions = useMeetupActions();
  const state = useMeetupState();

  const onAudioControlEvent = useCallback(
    (event: DataChannelMessage<AudioControlEvent>) => {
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
    const subscription = observer.subscribe({
      next: onAudioControlEvent,
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [state.dataChannel, onAudioControlEvent]);

  const muteAll = () => {
    actions.emitDataMessage("audio-control", {
      action: AudioControlActions.Mute,
    });
  };

  const muteAllExceptSpeaker = () => {
    console.log("muteAllExceptSpeaker() called")
    // Identify the speaker (participant with the highest audio level)
    const speaker = participants.reduce((prev, curr) => {
      return prev.audioLevel > curr.audioLevel ? prev : curr;
    }, participants[0]);

    // Filter out the speaker
    const participantsToMute = participants.filter((p) => p.sid !== speaker.sid);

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
        }
      );
    });

    console.log("Muted all except",
      speaker.name,
      speaker.identity);
  };

  const unmuteAll = () => {
    actions.emitDataMessage("audio-control", {
      action: AudioControlActions.Unmute,
    });
  };

  const mute = (participantId: string) => {
    console.log("mute");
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
      console.log("mute", actions.emitDataMessage(
        "audio-control",
        {
          action: AudioControlActions.Mute,
        },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
        },
      ));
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

  return { muteAll, unmuteAll, muteAllExceptSpeaker, mute, unmute };
}
