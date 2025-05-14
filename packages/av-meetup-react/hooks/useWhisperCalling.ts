import { useCallback, useMemo } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "./useObservable";

import {
  ParticipantMetadata,
  MeetupWhisperPusherEvents,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherHangedEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherRejectedEvent,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperPusherInitiatedEvent) => void;
  onAccepted?: (e: WhisperPusherAcceptedEvent) => void;
  onHanged?: (e: WhisperPusherHangedEvent) => void;
  onRejected?: (e: WhisperPusherRejectedEvent) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state } = useMeetup();

  const events = useMemo(() => {
    return state.whisperRoom?.events;
  }, [state.whisperRoom]);

  const initiate = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(
          state.localParticipant.metadata || "{}",
        ) as ParticipantMetadata;
      } catch (e) {
        console.warn("⚠️ Failed to parse participant metadata:", e);
      }

      const callerIdentity = state.localParticipant.identity;
      const sid = await state.room?.getSid(); // await the promise
      if (!sid) {
        throw new Error("Room SID is undefined");
      }
      const meetupId: string = sid;
      if (!metadata) {
        return;
      }

      const message: MeetupWhisperPusherEvents[MeetupWhisperPusherEventsEnum.INITIATED] =
        {
          metadata: {
            displayName: metadata?.displayName,
            email: metadata?.email,
            firstName: metadata?.firstName,
            lastName: metadata?.lastName,
            id: metadata?.id,
            image: metadata?.image,
            title: metadata?.title,
            uid: metadata?.uid,
            userId: metadata?.userId,
          },
          meetup: meetupId,
          from: callerIdentity,
          to: identity,
        };

      try {
        state.whisperRoom?.emitPusherEvent(
          MeetupWhisperPusherEventsEnum.INITIATED,
          message,
        );
      } catch (error) {
        console.error("❌ Error emitting whisper:", error);
      }
    },
    [state.localParticipant, state.room, state.whisperRoom],
  );

  const accept = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;
      const sid = await state.room?.getSid(); // await the promise
      if (!sid) {
        throw new Error("Room SID is undefined");
      }

      const meetupId = sid;
      // Instead of `this.container`
      const participant = state.whisperRoom?.participants.get(identity);
      if (!participant) {
        return;
      }

      state.whisperRoom?.startWhisper(identity);

      // const offer = await participant.createOffer({
      //   offerToReceiveAudio: true,
      // });
      if (!state.room?.localParticipant) {
        return;
      }

      // if (!offer) {
      //   return;
      // }

      const message: WhisperPusherAcceptedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
        // offer: offer,
      };

      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.ACCEPTED,
        message,
      );
    },
    [state],
  );

  const reject = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const sid = await state.room?.getSid(); // await the promise
      if (!sid) {
        throw new Error("Room SID is undefined");
      }
      const meetupId: string = sid;

      state.whisperRoom?.stopWhisper(state.localParticipant.identity);
      const message: WhisperPusherRejectedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
      };
      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.REJECTED,
        message,
      );
    },
    [state.localParticipant, state.room, state.whisperRoom],
  );

  const hang = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const sid = await state.room?.getSid(); // await the promise
      if (!sid) {
        throw new Error("Room SID is undefined");
      }
      const meetupId: string = sid;

      state.whisperRoom?.stopWhisper(state.localParticipant.identity);
      const message: WhisperPusherHangedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
      };
      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.HANGUP,
        message,
      );
    },
    [state.localParticipant, state.room, state.whisperRoom],
  );

  // const notAnswer = useCallback(
  //   async (callerId: string) => {
  //     if (!state.localParticipant) return;
  //
  //     const receiverId = state.localParticipant.identity;
  //     const message: WhisperNotAnswered = { callerId, receiverId };
  //
  //     await emit("not-answered", message);
  //   },
  //   [state.localParticipant, emit],
  // );

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.INITIATED), (e) => {
    console.log(e);
    if (typeof args.onInitiated === "function") {
      args.onInitiated(e);
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.ACCEPTED), (data) => {
    if (typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
    state.whisperRoom?.startWhisper(data.to);
    console.log(data);
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.REJECTED), (e) => {
    console.log(e);
    if (typeof args.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.HANGUP), (e) => {
    console.log(e);
    if (typeof args.onHanged === "function") {
      args.onHanged(e);
    }
  });

  return {
    initiate,
    accept,
    reject,
    hang,
  };
}
