import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import React from "react";
import { useParams } from "next/navigation";
import { slugToTitle } from "utils/string/slugToTitle";

export const useChangeMeetupPermalinkTitle = () => {
  const currentSpace = useSpace();
  const currentRoom = useRoom();
  const params = useParams();
  const { space } = params;

  const changeMeetupPermalinkTitle = React.useCallback(
    (
      meetupTitle: string,
      spaceUnderMeetup?: string,
      roomUnderMeetup?: string,
    ) => {
      if (!meetupTitle) return "";
      let title = meetupTitle?.split("-")[0] || "";
      if (!title) return meetupTitle;
      const spaceName = currentSpace?.space?.name || "";
      const spaceSlug = currentSpace?.space?.slug || "";
      const roomName = currentRoom?.name || "";
      if (roomUnderMeetup || currentRoom?.isRoom) {
        title = `${roomUnderMeetup || roomName} - ${title}`;
      } else {
        title =
          spaceUnderMeetup || spaceSlug === space
            ? `${spaceName} - ${title}`
            : slugToTitle(Array.isArray(space) ? space[0] : (space ?? "")) +
              " - " +
              title;
      }
      return title;
    },
    [
      currentSpace?.space?.name,
      currentSpace?.space?.slug,
      currentRoom?.name,
      currentRoom?.isRoom,
      space,
    ],
  );

  return changeMeetupPermalinkTitle;
};
