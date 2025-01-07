"use client";

import {
  PropsWithChildren,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { JoinPeekResponse } from "@av-meetup-core/schemas/mutations/join-peek.graphql";
import { MeetupService } from "@av-meetup-core/services";
import { RemoteParticipant, Room } from "livekit-client";
import { PeekActions, PeekState } from "@av-meetup-react/types";
import PeekContext from "@av-meetup-react/contexts/peek/peek.context";
import {
  GuestJoinPeekInput,
  JoinPeekGuestResponse,
} from "@av-meetup-core/schemas";

interface Props {
  token?: string;
  tenantId?: string;
}

function PeekProvider({ children, token, tenantId }: PropsWithChildren<Props>) {
  const meetupService = useMemo(() => {
    return new MeetupService();
  }, []);

  useEffect(() => {
    if (token && tenantId) {
      meetupService.update(token, tenantId);
    }
  }, [meetupService, tenantId, token]);

  const [room, setRoom] = useState<Room | null>(null);
  const [remoteParticipants, setRemoteParticipants] = useState<
    RemoteParticipant[]
  >([]);

  const joinPeek = async (
    id: string,
  ): Promise<JoinPeekResponse["joinPeek"] | undefined> => {
    try {
      const response = await meetupService.joinPeek(id);

      if (response) {
        const {
          tokenResponse: { token, serverUri },
        } = response;

        await connectRoom(serverUri, token);

        return response;
      }

      return undefined;
    } catch (error) {
      console.error("Failed to join meetup:", error);
      throw error;
    }
  };

  const joinPeekAsGuest = async (
    data: GuestJoinPeekInput,
  ): Promise<JoinPeekGuestResponse["joinPeekAsGuest"] | undefined> => {
    try {
      const response = await meetupService.joinPeekAsGuest(data);

      if (response) {
        const {
          tokenResponse: { token, serverUri },
        } = response;

        await connectRoom(serverUri, token);

        return response;
      }

      return undefined;
    } catch (error) {
      console.error("Failed to join meetup:", error);
      throw error;
    }
  };

  const exitPeek = useCallback(async () => {
    if (room) {
      await room.disconnect();
      setRoom(null);
      setRemoteParticipants([]);
    }
  }, [room]);

  const connectRoom = async (serverUri: string, token: string) => {
    try {
      const room = new Room({
        stopLocalTrackOnUnpublish: true,
      });
      setRoom(room);
      room.on("participantConnected", (participant) => {
        setRemoteParticipants((prev) => [...prev, participant]);
      });

      room.on("participantDisconnected", (participant) => {
        setRemoteParticipants((prev) =>
          prev.filter((p) => p.sid !== participant.sid),
        );
      });

      await room.connect(serverUri, token, {
        autoSubscribe: true,
      });

      const remotes = room.remoteParticipants
        ? Array.from(room.remoteParticipants.values())
        : [];
      setRemoteParticipants(remotes);

      console.log("Connected to room:", room);
    } catch (error) {
      console.error("Error connecting room:", error);
    }
  };

  const actions: PeekActions = {
    joinPeek,
    joinPeekAsGuest,
    exitPeek,
  };

  const state: PeekState = {
    room,
    remoteParticipant: remoteParticipants,
  };

  return (
    <PeekContext.Provider value={{ state, actions }}>
      {children}
    </PeekContext.Provider>
  );
}

export default PeekProvider;
