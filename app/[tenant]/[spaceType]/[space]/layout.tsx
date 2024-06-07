import RoomProvider, { RoomContext } from "context/Room.context";
import React from "react";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
}
const SpaceLayout = (props: SpaceLayoutProps) => {
  const { children, params } = props;
  return <RoomProvider space={params.space}>{children}</RoomProvider>;
};

export default SpaceLayout;
