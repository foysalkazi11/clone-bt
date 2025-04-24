import {
  MeetupDataChannels,
  MeetupEventsOfDataChannel,
} from "@av-meetup-core/types/meetup-data-channel";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import { useMeetup } from "@av-meetup-react/contexts";
import {
  DataPacket_Kind,
  DataPublishOptions,
  RemoteParticipant,
} from "livekit-client";
import { useCallback, useEffect, useMemo } from "react";

export interface DataChannelMessage {
  event: string;
  data: any;
}

export function useMeetupDataChannel<
  Events extends MeetupDataChannels = MeetupDataChannels,
  Channel extends keyof Events = keyof Events,
>(channel: Channel) {
  const emitter = useMemo(
    () => new RxTypedEmitter<MeetupEventsOfDataChannel<Events, Channel>>(),
    [],
  );
  const { state } = useMeetup();
  const onDataReceived = useCallback(
    async (
      payload: Uint8Array,
      participant?: RemoteParticipant,
      kind?: DataPacket_Kind,
      topic?: string,
    ) => {
      if (topic === channel) {
        const decodedMessage = new TextDecoder().decode(payload);
        const message: DataChannelMessage = JSON.parse(decodedMessage);
        emitter.emit(message.event, message.data);

        console.log("📥 Data Received:", {
          topic,
          participant: participant?.identity,
          kind,
          decoded: new TextDecoder().decode(payload),
        });
      }
    },
    [channel, emitter],
  );

  useEffect(() => {
    if (state.room) {
      state.room.on("dataReceived", onDataReceived);
    }

    return () => {
      if (state.room) {
        state.room.off("dataReceived", onDataReceived);
      }
    };
  }, [onDataReceived, state.room]);

  const emit = useCallback<
    <EventName extends keyof MeetupEventsOfDataChannel<Events, Channel>>(
      event: EventName,
      data: MeetupEventsOfDataChannel<Events, Channel>[EventName],
      options?: DataPublishOptions,
    ) => void
  >(
    async (
      event,
      data,
      options = {
        reliable: true,
      },
    ) => {
      console.log("📝 Emitting event:", event); // Log event being emitted
      console.log("💬 Event Data:", data); // Log the data being sent
      console.log("🔧 Options:", options); // Log the options being used

      if (state.room) {
        if (!options) {
          options = {
            reliable: true,
          };
        }
        options.topic = channel as string;
        const message = JSON.stringify({ event, data });

        const { localParticipant } = state.room;
        try {
          console.log("📤 Sending message:", message); // Log the message being sent
          await localParticipant.publishData(
            new TextEncoder().encode(message),
            options,
          );
          console.log("✅ Event emitted successfully!");
        } catch (error) {
          console.error("🚨 Error sending eventEmitter message:", error);
        }
      }
    },
    [state.room, channel],
  );

  return {
    events: emitter,
    emit,
  };
}
