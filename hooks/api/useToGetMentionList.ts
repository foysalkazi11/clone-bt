import { useLazyQuery } from "@apollo/client";

import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect } from "react";

const useToGetMentionList = (
  inputValue: string = "",
  showIncludeMe: boolean = false,
  spaceId: string = "",
  meetId: string = "",
) => {
  const { space, tenant } = useParams();
  const [getSuggestion, mentionsState] = useLazyQuery(
    GET_MENTION_SUGGESTION,
    {},
  );
  //const allUsers = data?.getUserMentionList || [];

  const handleGetUserSuggestions = React.useCallback(
    async (query: string) => {
      try {
        await getSuggestion({
          variables: {
            input: {
              searchTerm: query,
              spaceId: spaceId || (space as string),
              includeMe: showIncludeMe,
              meetId,
            },
          },
          // pollInterval: 5000,
        });
      } catch (error) {}
    },
    [getSuggestion, spaceId, space, showIncludeMe, meetId],
  );

  //Detect "@" and trigger GraphQL query to get user suggestions
  useEffect(() => {
    handleGetUserSuggestions(inputValue);
  }, [handleGetUserSuggestions, inputValue]);

  return mentionsState;
};

export default useToGetMentionList;
