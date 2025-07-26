import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import React from "react";

export const useChangeMeetupPermalinkTitle = () => {
  const currentSpace = useSpace();
  const currentRoom = useRoom();

  const changeMeetupPermalinkTitle = React.useCallback(
    (meetupTitle: string) => {
      if (!meetupTitle) return "";
      let title = meetupTitle?.split("-")[0] || "";
      if (!title) return meetupTitle;
      const spaceName = currentSpace?.space?.name || "";
      const roomName = currentRoom?.name || "";
      if (currentRoom?.isRoom) {
        title = `${roomName} - ${title}`;
      } else {
        title = `${spaceName} - ${title}`;
      }
      return title;
    },
    [currentSpace?.space?.name, currentRoom?.name, currentRoom?.isRoom],
  );

  return changeMeetupPermalinkTitle;
};
