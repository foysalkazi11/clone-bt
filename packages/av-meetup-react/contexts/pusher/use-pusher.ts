import { Channel } from "pusher-js";
import { useContext, useEffect, useState } from "react";
import { PusherContext } from "./pusher-context";

export function usePusher() {
  const state = useContext(PusherContext);

  if (!state) {
    throw new Error("usePusher must be used within a PusherProvider");
  }

  return state;
}

export function usePusherEvents(event: string, callback: Function) {
  const pusher = usePusher();

  useEffect(() => {
    pusher.instance?.bind(event, callback);
    return () => {
      pusher.instance?.unbind(event, callback);
    };
  }, [pusher.instance, event, callback]);
}

export function usePusherChannel(channel_name: string) {
  const [channel, setChannel] = useState<Channel | undefined>(undefined);
  const pusher = usePusher();

  useEffect(() => {
    const currentChannel = pusher?.instance?.subscribe(channel_name);
    setChannel(currentChannel);
    return () => {
      currentChannel?.unsubscribe();
    };
  }, [pusher, channel_name, setChannel]);

  return channel;
}

export function usePusherChannelBinding(data: {
  channel?: Channel;
  eventName: string;
  callback: Function;
  context?: any;
}) {
  useEffect(() => {
    if (!data.channel) return;

    data.channel.bind(data.eventName, data.callback, data.context);

    return () => {
      data.channel?.unbind(data.eventName, data.callback, data.context);
    };
  }, [data]);
}
