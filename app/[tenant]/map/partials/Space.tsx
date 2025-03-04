import React from "react";
import { Handle, Position } from "@xyflow/react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import Room from "./Room";
import { useDroppable } from "@dnd-kit/core";
import { Tree } from "../types";
import { InfoPanelContext } from "./InfoPanel";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import routes from "routes";

interface SpaceDropProps {
  isEdit: boolean;
  data: Tree;
  onSelect: (params: InfoPanelContext) => void;
}
const Space = (props: SpaceDropProps) => {
  const { isEdit, data, onSelect } = props;
  const router = useRouter();
  const navigate = useNavigation();
  const { setNodeRef } = useDroppable({
    disabled: !isEdit,
    id: data.slug,
  });
  const totalSpaceHeight = 7;
  const totalRoomHeight = data.children.length * 5;
  const marginBottom = 4;

  function onSelectSpace(e: React.MouseEvent<HTMLButtonElement>) {
    onSelect({ room: "", space: data.slug });
    e.stopPropagation();
  }
  return (
    <div
      style={{
        gridRowEnd: `span ${totalSpaceHeight + totalRoomHeight + marginBottom}`,
      }}
    >
      <div
        ref={setNodeRef}
        className={styles.space}
        style={{ height: `calc(100% - ${marginBottom * 10}px)` }}
      >
        <h3
          className={styles.space__title}
          style={
            data.children.length > 0
              ? { borderBottom: "1px solid var(--border)" }
              : {}
          }
          onClick={() => {
            router.push(
              navigate.toSpace({
                space: data.slug,
                page: routes.library.participants,
              }),
            );
          }}
        >
          <span className={styles.space__type}>
            <Icon icon={SPACE_ICON[data.spaceType]} color="primary" />
          </span>
          <span className="flex items-center">
            <i className="inline-flex items-center justify-center h-5 w-5 rounded text-xs bg-slate-200 mr-2">
              {data.membersCount}
            </i>
            {data.name}
          </span>
          <button onClick={onSelectSpace}>
            <Icon
              icon={faInfoCircle}
              className={styles.space__info}
              color="primary"
              size={16}
            />
          </button>
        </h3>
        <ul className={styles.space__list}>
          {data.children.map((room: any) => (
            <Room
              key={room.slug}
              isEdit={isEdit}
              room={room}
              data={data}
              onSelect={onSelect}
            />
          ))}
        </ul>
        {/* <div className="bg-white h-6 rounded-b-[15px]"></div> */}
      </div>
    </div>
  );
};

export default Space;
