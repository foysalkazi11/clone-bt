import { SpaceMessageGlobalQuery, SpaceMessageQuery } from "@type/graphql";
import React, { MutableRefObject, useEffect, useRef } from "react";

const usePagination = (
  data:
    | SpaceMessageQuery["listMessagesForSpace"]
    | SpaceMessageGlobalQuery["listMessagesForSpaceGlobal"]
    | undefined,
  loading: boolean,
  fetchMore: any,
  prevPosition: MutableRefObject<string>,
) => {
  const topRef = useRef<HTMLDivElement | null>(null);
  // Last Message in the list
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const { id } = entry.target;
          const listMessagesForSpace = data;
          if (!listMessagesForSpace) {
            return;
          }

          const { items, nextToken, prevToken } = listMessagesForSpace;
          if (id === "top" && nextToken && !loading) {
            prevPosition.current = "";
            fetchMore({
              variables: {
                nextToken,
              },
            });
          } else if (id === "bottom" && prevToken && !loading) {
            prevPosition.current = items[0]._id!;
            fetchMore({
              variables: {
                prevToken,
              },
            });
          }
        }
      });
    });

    if (topRef.current) {
      observer.observe(topRef.current);
    }
    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [data, fetchMore, loading, prevPosition]);

  return {
    /** First message pointer in the list */
    topRef,
    /** Last message pointer in the list */
    bottomRef,
  };
};

export default usePagination;
