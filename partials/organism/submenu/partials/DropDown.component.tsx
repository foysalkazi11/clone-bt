import MenuItems from "./MenuItems.component";
import styles from "../Submenu.module.scss";
import { TSubMenu } from "../Submenu.component";

type DropdownProps = {
  submenus: TSubMenu[];
  dropdown: boolean;
  depthLevel: number;
};

const Dropdown = ({ submenus, dropdown, depthLevel }: DropdownProps) => {
  depthLevel = depthLevel + 1;
  const dropdownClass = depthLevel > 1 ? styles["dropdown-submenu"] : "";

  return (
    <ul
      className={`${styles["dropdown"]} ${dropdownClass} ${dropdown ? styles["show"] : ""}`}
    >
      {submenus.map((submenu, index) => (
        <MenuItems items={submenu} key={index} depthLevel={depthLevel} />
      ))}
    </ul>
  );
};

export default Dropdown;
