import { RemoteParticipant } from "livekit-client";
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
    async (
      event: MeetupDataStreamEventsDataChannelPayload<AudioControlEvent>,
    ) => {
      const { action } = event.payload;

      switch (action) {
        case AudioControlActions.Mute:
          await actions.disableMicrophone();
          break;

        case AudioControlActions.Unmute:
          await actions.enableMicrophone();
          break;

        default:
          console.error("[onAudioControlEvent] Unknown action:", action);
      }
    },
    [actions],
  );

  useEffect(() => {
    const observer = state.dataChannel.on("audio-control");

    const subscription = observer.subscribe({
      next: (event) => {
        onAudioControlEvent(event);
      },
      error: (err) => {
        console.error("[AudioControlEvent] Error:", err);
      },
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [state.dataChannel, onAudioControlEvent]);

  const muteAll = () => {
    if (!state.dataChannel) {
      return;
    }
    actions.emitDataMessage(
      "audio-control",
      { action: AudioControlActions.Mute },
      {
        reliable: true,
        topic: "audio-control",
      },
    );
  };

  const muteAllExceptSpeaker = () => {
    const speaker = participants.length
      ? participants.reduce(
          (prev, curr) => (prev.audioLevel > curr.audioLevel ? prev : curr),
          participants[0],
        )
      : null;

    if (!speaker) {
      return;
    }

    const participantsToMute = participants.filter(
      (p) => p.sid !== speaker.sid,
    );

    participantsToMute.forEach((participant) => {
      actions.emitDataMessage(
        "audio-control",
        { action: AudioControlActions.Mute },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
          topic: "audio-control",
        },
      );
    });
  };

  const unmuteAll = () => {
    actions.emitDataMessage(
      "audio-control",
      { action: AudioControlActions.Unmute },
      {
        reliable: true,
        topic: "audio-control",
      },
    );
  };

  const mute = (participantId: string) => {
    const participant = participants.find((p) => p.sid === participantId);
    if (participant) {
      if (!state.dataChannel) {
        return;
      }

      actions.emitDataMessage(
        "audio-control",
        { action: AudioControlActions.Mute },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
          topic: "audio-control",
        },
      );
    } else {
      console.error(`[mute] Participant not found: ${participantId}`);
    }
  };

  const unmute = (participantId: string) => {
    const participant = participants.find((p) => p.sid === participantId);
    if (participant) {
      actions.emitDataMessage(
        "audio-control",
        { action: AudioControlActions.Unmute },
        {
          reliable: true,
          destinationIdentities: [participant.identity],
          topic: "audio-control",
        },
      );
    } else {
      console.log(`[unmute] Participant not found: ${participantId}`);
    }
  };

  return { muteAll, muteAllExceptSpeaker, unmuteAll, mute, unmute };
}
