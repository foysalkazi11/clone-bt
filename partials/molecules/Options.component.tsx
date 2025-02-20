import IconButton, {
  IconButtonProps,
} from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import {
  faEdit,
  faEllipsisV,
  faTrash,
} from "@fortawesome/pro-regular-svg-icons";
import React from "react";

interface OptionsProps extends IconButtonProps {
  onEdit?: () => void;
  onDelete?: () => void;
  moreMenu?: TMenu[];
}

const Options = (props: OptionsProps) => {
  const { onEdit, onDelete, ...iconButtonProps } = props;
  return (
    <Menu
      items={[
        { title: "Edit", icon: faEdit, handler: onEdit },
        { title: "Delete", icon: faTrash, handler: onDelete },
        ...(props?.moreMenu || []),
      ]}
    >
      <IconButton
        title="Menu"
        size={30}
        icon={faEllipsisV}
        {...iconButtonProps}
      />
    </Menu>
  );
};

export default Options;
