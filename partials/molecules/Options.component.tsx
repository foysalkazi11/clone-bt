import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faEdit,
  faEllipsisV,
  faTrash,
} from "@fortawesome/pro-regular-svg-icons";
import React from "react";

interface OptionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
}

const Options = (props: OptionsProps) => {
  const { onEdit, onDelete } = props;
  return (
    <Menu
      items={[
        { title: "Edit", icon: faEdit, handler: onEdit },
        { title: "Delete", icon: faTrash, handler: onDelete },
      ]}
    >
      <IconButton title="Menu" size={30} icon={faEllipsisV} />
    </Menu>
  );
};

export default Options;
