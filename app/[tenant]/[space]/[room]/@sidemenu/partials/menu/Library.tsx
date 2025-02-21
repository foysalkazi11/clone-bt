import { NotificationsQuery, GetArchivesQuery } from "@type/graphql";
import { useNotification } from "context/Notification.context";
import { TLink } from "data/menu";
import useNavigation from "hooks/useNavigation";
import { useSearchParams, useParams } from "next/navigation";
import { useState, Fragment } from "react";
import Accordion from "../utils/Accordion";
import Link from "../utils/Link";

type TMenuKey = keyof NotificationsQuery["listNotification"];
type TShelf = GetArchivesQuery["getAllSpaceArchives"][number];

interface LibraryMenuProps {
  libraries: TLink[];
  activeMenu: string;
  basePath?: string;
}
const LibraryMenu = (props: LibraryMenuProps) => {
  const { libraries, activeMenu } = props;

  const queryParams = useSearchParams();
  const queryParamsObject = Object.fromEntries(queryParams.entries());

  const navigate = useNavigation();
  const { space, room, meetup } = useParams<
    Params & { archiveId: string; profile: string }
  >();

  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const { notification, onResetNotification } = useNotification();

  return (
    <Fragment>
      {libraries.map((menu) =>
        menu.submenu && menu.submenu.length > 0 ? (
          <Accordion key={menu.link} {...menu} />
        ) : (
          <Link
            key={menu.link}
            title={menu.title}
            link={navigate.toSpace(
              {
                page: menu.link,
                queryParams: {
                  ...queryParamsObject,
                },
              },
              isRoom,
              isMeetup,
            )}
            icon={menu.icon}
            rightPanel
            active={activeMenu.includes(menu.link)}
            notification={notification[menu.link as TMenuKey]!}
            onClick={() => onResetNotification(menu.link as TMenuKey)}
          />
        ),
      )}
      {/* </div> */}
    </Fragment>
  );
};

export default LibraryMenu;
