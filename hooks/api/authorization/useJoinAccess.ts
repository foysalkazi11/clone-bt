import { useMutation } from "@apollo/client";
import { JOIN_PRIVATE_SPACE_REQUEST } from "@graphql/space.graphql";
import React from "react";

const useJoinAccess = () => {
  const [onRequestPrivate] = useMutation(JOIN_PRIVATE_SPACE_REQUEST);
};

export default useJoinAccess;
