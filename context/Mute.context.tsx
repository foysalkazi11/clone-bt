"use client";
import { useApolloClient, useQuery } from "@apollo/client";
import { GET_MUTE_STATUS } from "@graphql/mute.graphql";

import React, { createContext, useContext } from "react";

interface TMuteStatus {
  __typename: "MuteStatus";
  mutedRoomList: [];
  mutedSpaceList: [];
  unMutedBlogList: [];
  unMutedMediaList: [];
  muteUserList: [];
}

const MuteContext = createContext<{
  muteStatus: MuteStatus | undefined;
  updateMuteStatus: (
    key: keyof Omit<MuteStatus, "__typename" | "mutedRoomsWithSpace">,
    value: string,
    shouldAdd: boolean,
  ) => void;
  isExist: (
    key: keyof Omit<MuteStatus, "__typename" | "mutedRoomsWithSpace">,
    value: string,
  ) => boolean;
}>({
  muteStatus: {
    // __typename: "MuteStatus" || undefined,
    mutedRoomList: [],
    mutedSpaceList: [],
    unMutedBlogList: [],
    unMutedMediaList: [],
    muteUserList: [],
    mutedRoomsWithSpace: [],
  },
  updateMuteStatus: () => {},
  isExist: () => false,
});

interface MuteProviderProps {
  children: React.ReactNode;
}

const MuteStatusProvider: React.FC<MuteProviderProps> = (props) => {
  const { cache } = useApolloClient();
  const { data } = useQuery(GET_MUTE_STATUS, {
    // fetchPolicy: "cache-and-network",
  });
  //   console.log({ muteStatus: data });

  const isExist = React.useCallback(
    (
      key: keyof Omit<MuteStatus, "__typename" | "mutedRoomsWithSpace">,
      value: string,
    ) => {
      if (!data) return false;
      if (!data?.getMuteStatus) return false;
      //@ts-ignore
      if (!data?.getMuteStatus?.[key]) return false;
      //@ts-ignore
      return data?.getMuteStatus?.[key].includes(value);
    },
    [data?.getMuteStatus],
  );

  const updateMuteStatus = React.useCallback(
    (
      key: keyof Omit<MuteStatus, "__typename" | "mutedRoomsWithSpace">,
      value: string,
      shouldAdd: boolean,
    ) => {
      if (!data?.getMuteStatus) return;
      //@ts-ignore
      if (!data?.getMuteStatus?.[key]) return;
      //@ts-ignore
      const listToUpdate = data?.getMuteStatus?.[key] || []; // Get the current list from muteStatus or an empty array if undefined
      const updatedList = shouldAdd
        ? [...listToUpdate, value] // Add the id to the list
        : listToUpdate.filter((item: any) => item !== value); // Remove the id from the list
      cache.writeQuery({
        query: GET_MUTE_STATUS,
        data: { getMuteStatus: { ...data?.getMuteStatus, [key]: updatedList } },
      });
    },
    [data?.getMuteStatus],
  );
  return (
    <MuteContext.Provider
      value={{
        muteStatus: data?.getMuteStatus,
        updateMuteStatus,
        isExist,
      }}
    >
      {props.children}
    </MuteContext.Provider>
  );
};

export default MuteStatusProvider;

export const useMuteStatus = () => {
  return useContext(MuteContext);
};
