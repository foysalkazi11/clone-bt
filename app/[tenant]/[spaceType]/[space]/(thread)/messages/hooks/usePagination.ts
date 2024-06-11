import { DirectMessagesQuery, SpaceMessageQuery } from "@type/graphql";
import React, { MutableRefObject, useEffect, useRef } from "react";

const usePagination = (
  data: DirectMessagesQuery | undefined,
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
          const { items, nextToken } = data?.listMessagesForUser!;
          const prevToken = "";
          if (id === "top" && nextToken && !loading) {
            prevPosition.current = "";
            fetchMore({
              variables: {
                messageId: "",
                prevToken: "",
                nextToken: nextToken,
              },
            });
          } else if (id === "bottom" && prevToken && !loading) {
            prevPosition.current = items[0]._id!;
            fetchMore({
              variables: {
                messageId: "",
                prevToken: prevToken,
                nextToken: "",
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
  }, [data?.listMessagesForUser, fetchMore, loading, prevPosition]);

  return {
    /** First message pointer in the list */
    topRef,
    /** Last message pointer in the list */
    bottomRef,
  };
};

export default usePagination;
