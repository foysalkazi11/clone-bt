import { NotificationsQuery, GetArchivesQuery } from "@type/graphql";
import { useNotification } from "context/Notification.context";
import { TLink } from "data/menu";
import useNavigation from "hooks/useNavigation";
import { useSearchParams, useParams } from "next/navigation";
import { useState, Fragment } from "react";
import Accordion from "../utils/Accordion";
import Link from "../utils/Link";
import { usePanel } from "context/Panel.context";

type TMenuKey = keyof NotificationsQuery["listNotification"];

interface LibraryMenuProps {
  libraries: TLink[];
  activeMenu: string;
  basePath?: string;
}
const LibraryMenu = (props: LibraryMenuProps) => {
  const { libraries, activeMenu } = props;
  const { openPanel } = usePanel();

  const navigate = useNavigation();
  const { notification, onResetNotification } = useNotification();

  return (
    <Fragment>
      {libraries.map((menu) =>
        menu.submenu && menu.submenu.length > 0 ? (
          <Accordion
            {...menu}
            key={menu.link}
            link={navigate.toSpace({
              keepContext: true,
              page: menu.link,
              keepExistingSearchParams: true,
            })}
            active={activeMenu.includes(menu.link)}
          />
        ) : (
          <Link
            key={menu.link}
            title={menu.title}
            link={navigate.toSpace({
              page: menu.link,
              keepContext: true,
              keepExistingSearchParams: true,
            })}
            icon={menu.icon}
            rightPanel
            active={activeMenu.includes(menu.link)}
            notification={notification[menu.link as TMenuKey]!}
            onClick={() => {
              onResetNotification(menu.link as TMenuKey);
              openPanel("right");
            }}
          />
        ),
      )}
    </Fragment>
  );
};

export default LibraryMenu;
