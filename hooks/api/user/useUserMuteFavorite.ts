import { useMutation, useQuery } from "@apollo/client";
import { useCallback } from "react";
import {
  Favorite_A_USER,
  GET_USER_MUTE_AND_FAVORITE_STATUS,
  MUTE_A_USER,
} from "@graphql/mute.graphql";
import { useMuteStatus } from "context/Mute.context";
import notification from "library/notification";
import { faCommentSlash, faStar } from "@fortawesome/pro-light-svg-icons";
import { TMenu } from "@atomic/ui/button/menu/Menu.component";
import React from "react";

export const useUserMuteFavorite = (userId: string) => {
  const { updateMuteStatus } = useMuteStatus();

  const { data: statusData, loading: statusDataLoading } = useQuery(
    GET_USER_MUTE_AND_FAVORITE_STATUS,
    {
      variables: { userId },
    },
  );

  const [muteMutation, { loading: muteUserLoading }] = useMutation(MUTE_A_USER);
  const [favoriteMutation, { loading: favoriteUserLoading }] =
    useMutation(Favorite_A_USER);
  const userMuteFavoriteStatus = statusData?.getUserMuteAndFavoriteStatus;

  const handleToggleMute = useCallback(async () => {
    try {
      await muteMutation({
        variables: { userId },
        update: (cache, result) => {
          if (result.data?.muteAUser === undefined) return;
          cache.updateQuery(
            { query: GET_USER_MUTE_AND_FAVORITE_STATUS, variables: { userId } },
            (preCache) => {
              if (!preCache) return;
              return {
                getUserMuteAndFavoriteStatus: {
                  ...preCache?.getUserMuteAndFavoriteStatus,
                  isMuted: Boolean(result.data?.muteAUser),
                },
              };
            },
          );
          updateMuteStatus(
            "muteUserList",
            userId,
            result.data?.muteAUser ?? false,
          );
        },
      });
      notification(
        "success",
        `${userMuteFavoriteStatus?.isMuted ? "Unmuted" : "Muted"} successfully`,
      );
    } catch (error: any) {
      notification("error", `Mute operation failed: ${error.message}`);
    }
  }, [muteMutation, userId, userMuteFavoriteStatus?.isMuted, updateMuteStatus]);

  const handleToggleFavorite = useCallback(async () => {
    try {
      await favoriteMutation({
        variables: { userId },
        update: (cache, result) => {
          if (result.data?.addAUserToFavorite === undefined) return;
          cache.updateQuery(
            { query: GET_USER_MUTE_AND_FAVORITE_STATUS, variables: { userId } },
            (preCache) => {
              if (!preCache) return;
              return {
                getUserMuteAndFavoriteStatus: {
                  ...preCache?.getUserMuteAndFavoriteStatus,
                  isFavorite: Boolean(result.data?.addAUserToFavorite),
                },
              };
            },
          );
        },
      });
      notification("success", "Favorite status updated successfully");
    } catch (error: any) {
      notification("error", `Favorite update failed: ${error.message}`);
    }
  }, [userId, favoriteMutation]);

  const menus: TMenu[] = React.useMemo(() => {
    return [
      {
        title: `${userMuteFavoriteStatus?.isMuted ? "UnMute" : "Mute"} User`,
        icon: faCommentSlash,
        handler: handleToggleMute,
        isSelected: userMuteFavoriteStatus?.isMuted,
      },
      {
        title: `Favorite`,
        icon: faStar,
        handler: handleToggleFavorite,
        isSelected: userMuteFavoriteStatus?.isFavorite,
      },
    ];
  }, [
    userMuteFavoriteStatus?.isMuted,
    userMuteFavoriteStatus?.isFavorite,
    handleToggleMute,
    handleToggleFavorite,
  ]);

  return {
    userMuteFavoriteStatus,
    toggleMute: handleToggleMute,
    toggleFavorite: handleToggleFavorite,
    userMuteFavoriteStatusLoading: statusDataLoading,
    muteUserLoading: muteUserLoading,
    favoriteUserLoading: favoriteUserLoading,
    menus,
    // error: muteMutation.error || favoriteMutation.error,
  };
};
