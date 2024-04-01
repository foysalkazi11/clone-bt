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
    window.onbeforeunload = function (event) {
      myActivityStatus({
        variables: {
          status: true,
        },
      });

      // var message = "Important: Please click on 'Save' button to leave this page.";
      // if (typeof event == "undefined") {
      //   event = window.event;
      // }
      // if (event) {
      //   event.returnValue = message;
      // }
      // return message;
    };
  }, [myActivityStatus]);

  // useEffect(() => {
  //   setTimeout(() => {
  //     myActivityStatus({
  //       variables: {
  //         status: true,
  //       },
  //     });
  //   }, 1000 * 6);
  // }, [myActivityStatus]);

  const users = useMemo(() => {
    if (data && data.getUsersStatus?.users) {
      const users = JSON.parse(data.getUsersStatus?.users);
      userStatus(users);
    } else {
      return {};
    }
  }, [data]);

  const handleSetUser = (e: any) => {
    myActivityStatus({
      variables: {
        status: false,
      },
    });
  };

  return [users, handleSetUser];
};

export default useActivitiyStatus;
