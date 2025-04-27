import React from "react";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";

type Menu = {
  title: string;
  icon: TFontawesomeIcon;
  active: TFontawesomeIcon;
};
interface SwitchmenuProps {
  menus: Menu[];
  href: (menu: Menu) => string;
  checkActive: (menu: Menu) => boolean;
}
const Switchmenu = (props: SwitchmenuProps) => {
  const { menus, href, checkActive } = props;
  return (
    <div className="flex justify-center shadow-md sticky top-0 z-10">
      <menu className="flex gap-4 lg:gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {menus.map((menu) => {
          const isActive = checkActive(menu);
          return (
            <Link
              key={menu.title}
              href={href(menu)}
              className={`flex items-center justify-center p-2 sm:p-2 text-fg-light md:hover:text-fg-light hover:text-primary min-w-24 md:min-w-32 ${isActive ? "border-b border-primary text-primary" : ""}`}
            >
              <Icon
                icon={isActive ? menu.active : menu.icon}
                size={20}
                className="mr-1"
                color="primary"
              />
              <span className="text-14 font-medium text-nowrap">
                {menu.title}
              </span>
            </Link>
          );
        })}
      </menu>
    </div>
  );
};

export default Switchmenu;
