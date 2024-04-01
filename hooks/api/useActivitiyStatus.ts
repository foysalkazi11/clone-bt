import { makeVar, useMutation, useQuery, useSubscription } from "@apollo/client";
import { GET_ACTIVITY_STATUS, SET_USER_STATUS, SUBSCRIBE_USER_STATUS } from "@graphql/notification.graphql";
import React, { useEffect, useMemo } from "react";

export const userStatus = makeVar<{ [key: string]: boolean }>({});

const useActivitiyStatus = (tenantId: string) => {
  const { data } = useQuery(GET_ACTIVITY_STATUS);
  const [myActivityStatus] = useMutation(SET_USER_STATUS);
  useSubscription(SUBSCRIBE_USER_STATUS, {
    variables: {
      tenantId,
    },
    onData({ client: { cache }, data }) {
      if (!data) return;
      const userId = data.data?.onUpdateUserStatus?.userId;
      if (!userId) return;

      userStatus({
        ...userStatus(),
        [userId]: true,
      });
    },
  });

  useEffect(() => {
    setTimeout(() => {
      myActivityStatus();
    }, 1000 * 6);
  }, [myActivityStatus]);

  const users = useMemo(() => {
    if (data && data.getUsersStatus?.users) {
      const users = JSON.parse(data.getUsersStatus?.users);
      userStatus(users);
    } else {
      return {};
    }
  }, [data]);

  return users;
};

export default useActivitiyStatus;
