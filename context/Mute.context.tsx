"use client";
import { useApolloClient, useQuery } from "@apollo/client";
import { GET_MUTE_STATUS } from "@graphql/space.graphql";
import { MuteStatus, TenantGlobalInfoQuery } from "@type/graphql";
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
  updateMuteStatus: (status: MuteStatus) => void;
  isExist: (
    key: keyof Omit<MuteStatus, "__typename">,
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

  const isExist = (
    key: keyof Omit<MuteStatus, "__typename">,
    value: string,
  ) => {
    if (!data?.getMuteStatus) return false;
    if (!data?.getMuteStatus?.[key]) return false;
    return data?.getMuteStatus?.[key].includes(value);
  };

  const updateMuteStatus = (status: MuteStatus) => {
    cache.writeQuery({
      query: GET_MUTE_STATUS,
      data: { getMuteStatus: status },
    });
  };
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
