import { useLazyQuery } from "@apollo/client";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";
import React from "react";

const useCheckUser = (tenantId: string) => {
  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE);

  return (email: string) =>
    checkUser({
      variables: {
        input: {
          email,
          tenantId,
        },
      },
    });
};

export default useCheckUser;
