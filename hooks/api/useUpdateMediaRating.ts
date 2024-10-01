import { useMutation } from "@apollo/client";
import notification from "@atomic/atoms/Notification.component";
import { ADD_MEDIA_RATING, GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { AddMediaRatingInput } from "@type/graphql";
import { TSpaceMessageQuery } from "./useSpaceMessage";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";

const useUpdateMediaRating = () => {
  const [updateMediaRating] = useMutation(ADD_MEDIA_RATING);

  const handleChangeUserRating = async (
    input: AddMediaRatingInput,
    updateRatingFrom: "shelf" | "blog" = "shelf",
    variables?: TSpaceMessageQuery,
  ) => {
    try {
      await updateMediaRating({
        variables: {
          input,
        },
        update: (cache, ratingData) => {
          if (!ratingData) return;

          if (updateRatingFrom === "shelf") {
            // Update the local cache with the new rating data
            // new to update listMessagesForSpace mediaInfo for mediaId , blogInfo for blogId
            cache.updateQuery(
              {
                query: GET_A_MEDIA_DATA,
                variables: { mediaId: input.mediaId },
              },
              (data) => {
                if (!data?.getAMediaData) return data;
                const rating = ratingData.data?.addMediaRating;
                return {
                  getAMediaData: {
                    ...data.getAMediaData,
                    myRating: rating?.myRating,
                    averageRatings: rating?.averageRatings,
                    totalRatings: rating?.totalRatings,
                    ratingsCount: rating?.ratingsCount,
                  },
                };
              },
            );
          }
          if (updateRatingFrom === "blog" && variables) {
            cache.updateQuery(
              { query: GET_SPACE_MESSAGES, variables },
              // @ts-ignore
              (data) => {
                if (!data) return;
                const rating = ratingData.data?.addMediaRating;
                let blogInfo = {
                  ...data?.listMessagesForSpace.blogInfo,
                  myRating: rating?.myRating,
                  averageRatings: rating?.averageRatings,
                  totalRatings: rating?.totalRatings,
                  ratingsCount: rating?.ratingsCount,
                };
                return {
                  listMessagesForSpace: {
                    ...data?.listMessagesForSpace,
                    items: [],
                    blogInfo,
                  },
                };
              },
            );
          }
          if (updateRatingFrom === "shelf" && variables) {
            cache.updateQuery(
              { query: GET_SPACE_MESSAGES, variables },
              // @ts-ignore
              (data) => {
                if (!data) return;
                const rating = ratingData.data?.addMediaRating;
                let mediaInfo = {
                  ...data?.listMessagesForSpace.mediaInfo,
                  myRating: rating?.myRating,
                  averageRatings: rating?.averageRatings,
                  totalRatings: rating?.totalRatings,
                  ratingsCount: rating?.ratingsCount,
                };
                return {
                  listMessagesForSpace: {
                    ...data?.listMessagesForSpace,
                    items: [],
                    mediaInfo,
                  },
                };
              },
            );
          }
        },
      });
      notification("success", "Update Media rating successfully");
    } catch (error) {
      notification("error", "Failed to update Media rating");
    }
  };

  return handleChangeUserRating;
};

export default useUpdateMediaRating;
