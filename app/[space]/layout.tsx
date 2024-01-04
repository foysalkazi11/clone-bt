"use client";
import { useQuery } from "@apollo/client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Header, { TBreadcrumb } from "@atomic/organism/Header/Header.component";
import Menu from "@atomic/organism/Menu/Menu.component";
import { faBooks } from "@fortawesome/pro-light-svg-icons";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import { SpaceQuery } from "@type/graphql";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { createContext, useContext, useMemo, useState } from "react";
import styles from "./layout.module.scss";
import FeedThread from "@atomic/organism/Threads/Feed/FeedThread.component";
import RoomThread from "@atomic/organism/Threads/Room/RoomThread.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";

const getCenterWidth = (menu: boolean, settings: boolean) => {
  if (menu && settings) {
    return { width: "50%" };
  } else if (menu && !settings) {
    return { width: "83%" };
  } else if (!menu && settings) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};

interface ISpaceContext {
  id: string;
  space: SpaceQuery["getSpaceById"];
  menu: (value?: boolean) => boolean;
  page: (value?: boolean) => boolean;
  breadcrums: (value?: TBreadcrumb[]) => TBreadcrumb[];
}

const SpaceContext = createContext<ISpaceContext>({
  id: "",
  space: {
    _id: "",
    facilitators: [],
    members: [],
    name: "",
    isEnabledJoin: false,
    isPublishedToDiscovery: false,
    spaceImage: null,
  },
  menu: () => true,
  page: () => true,
  breadcrums: () => [],
});

interface LayoutProps {
  /** Contolling global feed or specific space feed */
  all?: boolean;
  /** Contolling global feed or specific space feed */
  room?: boolean;
  /** Custom component for center block */
  main?: React.ReactNode;
  /** Breadcrums for submenu */
  breadcrums?: TBreadcrumb[];
  children?: React.ReactNode;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // const { children, main, all, room } = props;
  const params = useParams<{ space: string }>();
  const roomId = "";
  const spaceId = params.space;

  const { data } = useQuery(GET_SPACE_BY_ID, {
    variables: {
      spaceId,
    },
    skip: !spaceId,
  });

  const [showMenu, setShowMenu] = useState(true);
  const [showSettings, setShowSettings] = useState(true);
  const [breadcrums, setBreadcrums] = useState<TBreadcrumb[]>([]);

  const CenterPanel = useMemo(() => {
    if (roomId) return <RoomThread />;

    if (spaceId) {
      return <SpaceThread spaceId={spaceId} />;
    } else {
      return <div>Couldn&apos;t find Center Panel</div>;
    }
  }, [spaceId]);

  const showMenuHandler = (value?: boolean) => {
    if (value) {
      setShowMenu(value);
      return value;
    }
    return showMenu;
  };

  const showPageHandler = (value: boolean) => {
    setShowSettings(value);
    return value;
  };

  const showBreadcrums = (value: TBreadcrumb[]) => {
    setBreadcrums(value);
    return value;
  };

  return (
    <SpaceContext.Provider
      value={{
        id: spaceId,
        space: data?.getSpaceById,
        menu: showMenuHandler,
        page: showPageHandler,
        breadcrums: showBreadcrums,
      }}
    >
      <div className={styles.container}>
        <Header links={breadcrums} />
        <Panel always width="17%" icon={faBooks} open={showMenu} onClose={() => setShowMenu((prev) => !prev)}>
          <Menu isGlobal={false} />
        </Panel>
        <div style={getCenterWidth(showMenu, showSettings)}>
          <div className={styles.container__center}>{CenterPanel}</div>
        </div>
        <Panel
          width={showSettings ? "33%" : "0%"}
          always
          direction="right"
          open={showSettings}
          onClose={() => setShowSettings((prev) => !prev)}
        >
          <div className="mb-50">{children}</div>
        </Panel>
      </div>
    </SpaceContext.Provider>
  );
}

export const useSpace = () => {
  return useContext(SpaceContext);
};
