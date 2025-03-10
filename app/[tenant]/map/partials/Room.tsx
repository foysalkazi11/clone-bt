import Icon from "@atomic/atoms/Icon/Icon.component";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { SPACE_ICON } from "data/spaces";
import React, { useState } from "react";

import styles from "../page.module.scss";
import { useDraggable } from "@dnd-kit/core";
import { InfoPanelContext } from "./InfoPanel";
import { RoomNode, Tree } from "../types";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import routes from "routes";
import { SpaceAccessEnum } from "@type/graphql";
import { faLock } from "@fortawesome/pro-regular-svg-icons";

interface RoomProps {
  isEdit: boolean;
  index: number;
  data: Tree;
  room: RoomNode;
  onSelect: (params: InfoPanelContext) => void;
}
const Room = (props: RoomProps) => {
  const { isEdit, room, data, index, onSelect } = props;
  const [isDragging, setIsDragging] = useState(false);
  const router = useRouter();
  const navigate = useNavigation();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    disabled: !isEdit,
    id: room.slug!,
    data: {
      prevSpace: data.slug,
      room: room,
    },
  });
  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;
  return (
    <li
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        ...style,
        cursor: isEdit ? "grab" : "pointer",
      }}
      className="px-2 last:px-0 hover:bg-zinc-100"
      onClick={() => {
        if (isEdit) return;
        router.push(
          navigate.toSpace({
            space: data.slug,
            page: routes.library.rooms,
            extension: [room.slug!, routes.library.participants],
          }),
        );
      }}
    >
      <div
        className={styles.room}
        style={{
          padding: index == data.children.length - 1 ? "0 8px" : "unset",
        }}
      >
        <span className="flex items-center text-zinc-800 font-medium text-sm">
          <i className="inline-flex items-center justify-center h-5 w-5 rounded text-xs bg-slate-200 mr-2">
            {room.membersCount}
          </i>
          {room.name}
          {room.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Private && <Icon icon={faLock} />}
        </span>
        <button
          onPointerDown={() => setIsDragging(false)} // Reset drag state on pointer down
          onPointerMove={() => setIsDragging(true)} // Mark as dragging on move
          onPointerUp={(event) => {
            if (!isDragging) {
              onSelect({ room: room.slug!, space: data.slug });
            }
          }}
          onClick={(e) => {
            if (isEdit) return;
            e.stopPropagation();
            onSelect({ room: room.slug!, space: data.slug });
          }}
        >
          <Icon
            icon={faInfoCircle}
            className={styles.infoIcon}
            color="primary"
            size={16}
          />
        </button>
      </div>
    </li>
  );
};

export default Room;
