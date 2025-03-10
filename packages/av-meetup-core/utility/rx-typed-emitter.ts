"use client";
import { Observable, Subject } from "rxjs";

interface EventsMap {
  [event: string]: any;
}

type EventNames<Map extends EventsMap> = keyof Map & (string | number);

export class RxTypedEmitter<ListenEvents extends EventsMap> {
  private subjects: Map<EventNames<ListenEvents>, Subject<any>> = new Map();

  private getSubject<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
  ): Subject<ListenEvents[EventType]> {
    if (!this.subjects.has(eventName)) {
      this.subjects.set(eventName, new Subject<ListenEvents[EventType]>());
    }
    return this.subjects.get(eventName)!;
  }

  on<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
  ): Observable<ListenEvents[EventType]> {
    return this.getSubject(eventName).asObservable();
  }

  emit<EventType extends EventNames<ListenEvents>>(
    eventName: EventType,
    eventData: ListenEvents[EventType],
  ) {
    this.getSubject(eventName).next(eventData);
  }

  off<EventType extends EventNames<ListenEvents>>(eventName: EventType) {
    this.subjects.get(eventName)?.complete();
    this.subjects.delete(eventName);
  }

  reset() {
    this.subjects.forEach((subject) => subject.complete());
    this.subjects.clear();
  }
}
