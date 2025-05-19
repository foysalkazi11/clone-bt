import { useCallback, useMemo, useRef } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { v4 as uuidV4 } from "uuid";
import {
  ParticipantMetadata,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherHangedEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherRejectedEvent,
  MeetupWhisperPusherEventsEmitter,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";
import { useObservable } from "@av-meetup-react/hooks/useObservable";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperPusherInitiatedEvent) => void;
  onAccepted?: (e: WhisperPusherAcceptedEvent) => void;
  onHanged?: (e: WhisperPusherHangedEvent) => void;
  onRejected?: (e: WhisperPusherRejectedEvent) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state } = useMeetup();
  const callerDataRef = useRef<{
    room: string;
    identity: string;
    token: string;
  } | null>(null);

  const events = useMemo(() => {
    return state.whisperRoom?.events;
  }, [state.whisperRoom]);

  const initiate = useCallback(
    async (identity: string) => {
      console.log("📞 Initiating whisper call to:", identity);

      if (!state.localParticipant) {
        console.log("❌ No local participant found");
        return;
      }

      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(
          state.localParticipant.metadata || "{}",
        ) as ParticipantMetadata;
        console.log("📄 Parsed metadata:", metadata);
      } catch (e) {
        console.log("⚠️ Failed to parse participant metadata:", e);
      }

      const callerIdentity = state.localParticipant.identity;

      if (!metadata) {
        console.log("❌ Metadata is undefined, cannot initiate call.");
        return;
      }

      const message: MeetupWhisperPusherEventsEmitter[MeetupWhisperPusherEventsEnum.INITIATED] =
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
          room: uuidV4(),
          from: callerIdentity,
          to: identity,
        };

      console.log("📤 Emitting INITIATED whisper event with message:", message);

      try {
        const dataString = JSON.stringify({
          event: "INITIATED",
          data: message,
        });

        const encoded = new TextEncoder().encode(dataString);

        state.room?.localParticipant?.publishData(encoded, { reliable: true });
      } catch (error) {
        console.log("❌ Error emitting whisper:", error);
      }
    },
    [state],
  );

  const accept = useCallback(
    async (room: string, identity: string, token: string, server: string) => {
      console.log("✅ Accepting whisper call from:", identity);
      if (!state.localParticipant) {
        console.log("❌ No local participant available to accept");
        return;
      }

      state.whisperRoom?.startWhisper(identity, token, server);
      if (!state.room?.localParticipant) {
        console.log("❌ No local participant in main room");
        return;
      }

      const message: Omit<WhisperPusherAcceptedEvent, "serverUri" | "token"> = {
        room,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting ACCEPTED whisper event:", message);

      try {
        const dataString = JSON.stringify({
          event: "ACCEPTED",
          data: message,
        });

        const encoded = new TextEncoder().encode(dataString);

        state.room?.localParticipant?.publishData(encoded, { reliable: true });
      } catch (error) {
        console.log("❌ Error emitting ACCEPTED whisper:", error);
      }
    },
    [state],
  );

  const reject = useCallback(
    async (room: string, identity: string) => {
      console.log("❌ Rejecting whisper call from:", identity);
      if (!state.localParticipant) {
        console.log("❌ No local participant available to reject");
        return;
      }

      const sid = await state.room?.getSid();
      if (!sid) {
        console.log("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const message: WhisperPusherRejectedEvent = {
        room: sid,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting REJECTED whisper event:", message);

      try {
        const dataString = JSON.stringify({
          event: "REJECTED",
          data: message,
        });

        const encoded = new TextEncoder().encode(dataString);

        state.room?.localParticipant?.publishData(encoded, { reliable: true });
      } catch (error) {
        console.log("❌ Error emitting REJECTED whisper:", error);
      }
    },
    [state],
  );

  const hang = useCallback(
    async (room: string, identity: string) => {
      console.log("📴 Hanging up whisper call with:", identity);
      if (!state.localParticipant) {
        console.log("❌ No local participant to hang up");
        return;
      }

      await state.whisperRoom?.stopWhisper(identity);

      const sid = await state.room?.getSid();
      if (!sid) {
        console.log("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const message: WhisperPusherHangedEvent = {
        room: sid,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting HANGUP whisper event:", message);

      try {
        const dataString = JSON.stringify({
          event: "HANGUP",
          data: message,
        });

        const encoded = new TextEncoder().encode(dataString);

        state.room?.localParticipant?.publishData(encoded, { reliable: true });
      } catch (error) {
        console.log("❌ Error emitting HANGUP whisper:", error);
      }
    },
    [state],
  );

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.INITIATED), (data) => {
    if (typeof args.onInitiated === "function") {
      args.onInitiated(data as WhisperPusherInitiatedEvent);
      callerDataRef.current = {
        room: data.room,
        identity: data.from,
        token: data.token, // ensure e.token exists
      };
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.ACCEPTED), (data) => {
    if (typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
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
    callerDataRef,
  };
}
