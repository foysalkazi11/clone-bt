// import { useCallback, useEffect, useMemo } from "react";
// import { RxTypedEmitter } from "@av-meetup-core/utility";
// import { useMeetup } from "@av-meetup-react/contexts";
// import { SendTextOptions, TextStreamReader } from "livekit-client";
// import { MeetupTextStreamEvents } from "@av-meetup-react/types/meetup-data-streams-whisper";
// import { MeetupEventsOTextStream } from "@av-meetup-react/types/meetup-data-stream.types";
// import { TextStreamWhisperInterface } from "@av-meetup-react/types";
//
// export function useMeetupTextStream<
//   Events extends MeetupTextStreamEvents = MeetupTextStreamEvents,
//   Channel extends keyof Events = keyof Events,
// >(channel: Channel) {
//   const emitter = useMemo(
//     () => new RxTypedEmitter<MeetupEventsOTextStream<Events, Channel>>(),
//     [],
//   );
//   const { state } = useMeetup();
//
//   const onData = useCallback(
//     async (reader: TextStreamReader, participantInfo: { identity: string }) => {
//       const text: string = await reader.readAll();
//       const message: TextStreamWhisperInterface = JSON.parse(text);
//       emitter.emit(message.event, {
//         payload: message.data,
//         identity: participantInfo.identity,
//       } as MeetupEventsOTextStream<Events, Channel>[typeof message.event]);
//     },
//     [],
//   );
//
//   // useEffect(() => {
//   //   if (state.room) {
//   //     state.room.registerTextStreamHandler(channel as string, onData)
//   //   }
//   // }, [channel, state.room]);
//
//   const emit = useCallback<
//     <EventName extends keyof MeetupEventsOTextStream<Events, Channel>>(
//       event: EventName,
//       data: MeetupEventsOTextStream<Events, Channel>[EventName]["payload"],
//       options?: SendTextOptions,
//     ) => void
//   >(
//     async (
//       event,
//       data,
//       options = {
//         topic: channel as string,
//       },
//     ) => {
//       const sendTextOptions = options ?? {};
//       sendTextOptions.topic = channel as string;
//       const message = JSON.stringify({ event, data });
//       await state?.room?.localParticipant.sendText(message, sendTextOptions);
//     },
//     [channel, state?.room?.localParticipant],
//   );
//
//   return {
//     events: emitter,
//     emit,
//   };
// }
