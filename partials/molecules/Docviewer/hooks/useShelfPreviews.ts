import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_SHELF_THUMBNAILS } from "@graphql/shelf.graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import React, { useCallback } from "react";
import routes from "routes";

const useShelfPreviews = () => {
  const navigate = useNavigation();
  const params = useParams<
    Params & { archiveId: string; mediaId: string; shelfId: string }
  >();

  const [getSurroundingElements] = useLazyQuery(GET_SHELF_THUMBNAILS, {
    variables: {
      input: {
        archiveIds:
          params.space === "home" ? [] : [params?.archiveId || params?.shelfId],
        mediaId: params.mediaId,
        limit: 3,
        nextToken: "",
        prevToken: "",
      },
    },
  });

  const goNext = useCallback(async () => {
    const response = await getSurroundingElements();
    const data = response.data?.getAllMediaWithPointer?.medias;
    if (!data) return;
    const lastEl = data[data.length - 1];
    navigate.push(
      navigate.toSpace({
        page: routes.library.shelves,
        extension: [lastEl.shelfVersion?._id!, "media", lastEl._id],
        keepContext: true,
      }),
    );
  }, [getSurroundingElements, navigate]);

  const goPrev = useCallback(async () => {
    const response = await getSurroundingElements();
    const data = response.data?.getAllMediaWithPointer?.medias;
    if (!data) return;
    const lastEl = data[0];
    navigate.push(
      navigate.toSpace({
        page: routes.library.shelves,
        extension: [lastEl.shelfVersion?._id!, "media", lastEl._id],
        keepContext: true,
      }),
    );
  }, [getSurroundingElements, navigate]);

  return { goNext, goPrev };
};

export default useShelfPreviews;
