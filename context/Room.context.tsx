"use client";
import React, { createContext, useContext, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_ROOM } from "../graphql/room.graphql";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { string } from "zod";

interface IRoomContext {
  isRoom: boolean;
  id: string;
  name: string;
  slug: string;
  description: string;
  isPrivate: boolean;
  exitRoom?: () => void;
  roomImage: {
    hash: string;
    url: string;
  };
  discoveryImage: string;
  spaceId: {
    slug: string;
    spaceType: string;
  };
}

export const DEFAULT_ROOM = {
  isRoom: false,
  id: "",
  name: "",
  slug: "",
  description: "",
  isPrivate: false,
  roomImage: {
    hash: "",
    url: "",
  },
  discoveryImage: "",
  spaceId: {
    slug: "",
    spaceType: "",
  },
};

export const RoomContext = createContext<IRoomContext>(DEFAULT_ROOM);

const RoomProvider = (props: React.PropsWithChildren<{ space: string }>) => {
  const { children, space } = props;

  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const spaceRoomId = searchParams.get("room") ?? "";

  const [room, setRoom] = useState<IRoomContext>(DEFAULT_ROOM);
  const exitRoom = () => {
    setRoom(DEFAULT_ROOM);
    router.push(pathName);
  };

  useQuery(GET_ROOM, {
    variables: {
      input: {
        spaceId: space,
        spaceRoomId,
      },
    },
    skip: !space || !spaceRoomId,
    onCompleted(data) {
      setRoom({
        isRoom: true,
        id: data.getSpaceRoomById._id,
        name: data.getSpaceRoomById.name,
        slug: data.getSpaceRoomById.slug,
        description: data.getSpaceRoomById.description ?? "",
        isPrivate: data.getSpaceRoomById.isPrivate || false,
        roomImage: {
          hash: data.getSpaceRoomById.roomImage?.hash || "",
          url: data.getSpaceRoomById.roomImage?.url || "",
        },
        discoveryImage: data.getSpaceRoomById.discoveryImage || "",
        spaceId: {
          slug: data.getSpaceRoomById.spaceId?.slug || "",
          spaceType: data.getSpaceRoomById.spaceId?.spaceType || "",
        },
      });
    },
  });

  return (
    <RoomContext.Provider value={{ ...room, exitRoom }}>
      {children}
    </RoomContext.Provider>
  );
};

export default RoomProvider;

export const useRoom = () => {
  const room = useContext(RoomContext);
  return room;
};
