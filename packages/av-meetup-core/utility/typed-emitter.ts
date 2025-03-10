"use client";

interface DefaultEventsMap {
  [event: string]: (...args: any[]) => void;
}

interface EventsMap {
  [event: string]: any;
}

type EventNames<Map extends EventsMap> = keyof Map & (string | number);

type EventParams<
  Map extends EventsMap,
  Ev extends EventNames<Map>,
> = Parameters<Map[Ev]>;

type CallbackInterface<
  ListenEvents extends EventsMap,
  EventType extends EventNames<ListenEvents> = EventNames<ListenEvents>,
> = {
  [K in EventType]?: Set<ListenEvents[K]>;
};

export class TypedEmitter<ListenEvents extends EventsMap = DefaultEventsMap> {
  private callbacks: CallbackInterface<ListenEvents> = {};
  private once_callbacks: CallbackInterface<ListenEvents> = {};

  addEventListener<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    listener: ListenEvents[EventType],
  ) {
    this.on(eventName, listener);
  }

  removeEventListener<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    listener: ListenEvents[EventType],
  ) {
    this.off(eventName, listener);
  }

  on<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    listener: ListenEvents[EventType],
  ) {
    if (!this.callbacks[eventName]) {
      this.callbacks[eventName] = new Set();
    }

    this.callbacks[eventName].add(listener);
  }

  once<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    listener: ListenEvents[EventType],
  ) {
    if (!this.once_callbacks[eventName]) {
      this.once_callbacks[eventName] = new Set();
    }
    this.once_callbacks[eventName].add(listener);
  }

  off<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    listener: ListenEvents[EventType],
  ) {
    if (eventName in this.callbacks) {
      const callbacks = this.callbacks[eventName];
      if (callbacks) {
        callbacks.delete(listener);
      }
    }
  }

  emit<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    ...args: EventParams<ListenEvents, EventType>
  ) {
    if (eventName in this.callbacks) {
      const callbacks = this.callbacks[eventName];
      if (callbacks) {
        callbacks.forEach((callback) => {
          callback(...args);
        });
      }
    }

    if (eventName in this.once_callbacks) {
      const callbacks = this.once_callbacks[eventName];
      if (callbacks) {
        callbacks.forEach((callback) => {
          callback(...args);
          callbacks.delete(callback);
        });
      }
    }
  }

  close() {
    this.callbacks = {};
    this.once_callbacks = {};
  }
}
