"use client";
import React, { createContext, useContext, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_ROOM } from "../graphql/room.graphql";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { GetSpaceRoomByIdQuery } from "@type/graphql";

type TRoom = GetSpaceRoomByIdQuery["getSpaceRoomById"];
interface IRoomContext extends TRoom {
  slug: string;
  roomSlug: string;
  isRoom: boolean;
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
  slug: string;
  data: GetSpaceRoomByIdQuery["getSpaceRoomById"] | null;
  children: React.ReactNode;
}
const RoomProvider = (props: RoomProviderProps) => {
  const { children, slug, data } = props;

  const router = useRouter();
  const [room, setRoom] = useState<IRoomContext>({
    _id: data?._id ?? "",
    name: data?.name ?? "",
    slug: slug,
    roomSlug: slug,
    description: data?.description ?? "",
    isPrivate: data?.isPrivate ?? false,
    isRoom: data !== null,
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
