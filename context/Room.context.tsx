"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_ROOM } from "../graphql/room.graphql";
import { usePathname } from "next/navigation";
import { GetSpaceRoomByIdQuery, SpaceAccessEnum } from "@type/graphql";

const regex = /rooms\/([^\/]+)/;
type TRoom = GetSpaceRoomByIdQuery["getSpaceRoomById"];
interface IRoomContext extends TRoom {
  slug: string;
  roomSlug: string;
  isRoom: boolean;
  isPrivate: boolean;
  exitRoom?: () => void;
}

export const DEFAULT_ROOM: IRoomContext = {
  __typename: "SpaceRoomPopulated",
  _id: "",
  name: "",
  slug: "",
  roomSlug: "",
  description: "",
  isPrivate: false,
  isRoom: false,
};

export const RoomContext = createContext<IRoomContext>(DEFAULT_ROOM);

interface RoomProviderProps {
  // slug: string;
  // data: GetSpaceRoomByIdQuery["getSpaceRoomById"] | null;
  space: string;
  children: React.ReactNode;
}
const RoomProvider = (props: RoomProviderProps) => {
  const { children, space } = props;

  const pathName = usePathname();
  const roomSlug = pathName.match(regex)?.[1];

  const [room, setRoom] = useState<IRoomContext>(DEFAULT_ROOM);

  useQuery(GET_ROOM, {
    variables: {
      input: {
        spaceId: space,
        spaceRoomId: roomSlug!,
      },
    },
    skip: !roomSlug,
    onCompleted: ({ getSpaceRoomById }) => {
      setRoom({
        ...getSpaceRoomById,
        roomSlug: getSpaceRoomById.slug,
        isRoom: true,
        isPrivate:
          getSpaceRoomById.hubSettingInfo?.settings.spaceAccess !==
          SpaceAccessEnum.Public,
      });
    },
  });

  const exitRoom = () => {
    setRoom(DEFAULT_ROOM);
  };

  return (
    <RoomContext.Provider
      value={{
        ...room,
        exitRoom,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export default RoomProvider;

export const useRoom = () => {
  const room = useContext(RoomContext);
  return room;
};
