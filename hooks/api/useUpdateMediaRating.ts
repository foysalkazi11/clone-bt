import { useMutation } from "@apollo/client";
import notification from "@atomic/atoms/Notification.component";
import { ADD_MEDIA_RATING, GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { AddMediaRatingInput } from "@type/graphql";

const useUpdateMediaRating = () => {
  const [updateMediaRating] = useMutation(ADD_MEDIA_RATING);

  const handleChangeUserRating = async (
    input: AddMediaRatingInput,
    updateRatingFrom: "shelf" | "blog" = "shelf",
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
            // cache.updateQuery(
            //   {
            //     query: GET_A_MEDIA_DATA,
            //     variables: { mediaId: input.mediaId },
            //   },
            //   (data) => {
            //     if (!data?.getAMediaData) return data;
            //     const rating = ratingData.data?.addMediaRating;
            //     return {
            //       getAMediaData: {
            //         ...data.getAMediaData,
            //         myRating: rating?.myRating,
            //         averageRatings: rating?.averageRatings,
            //         totalRatings: rating?.totalRatings,
            //         ratingsCount: rating?.ratingsCount,
            //       },
            //     };
            //   },
            // );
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
