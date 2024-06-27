import React, { useMemo } from "react";
import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faHome,
  faEllipsisV,
  faDoorOpen,
  faRightFromBracket,
  faArrowLeft,
  faUser,
  IconDefinition,
} from "@fortawesome/pro-light-svg-icons";
import { useSpace } from "context/Space.context";
import { SPACE_ICON } from "data/spaces";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useRoom } from "context/Room.context";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { MessageParams } from "../types";
import { SearchParams } from "../types/enums";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

interface ThreadHeaderProps {
  isRoom: boolean;
  title?: string;
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title = "Unknown" } = props;
  const router = useRouter();
  const { spaceType, receiver } = useParams<Params & MessageParams>();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const { isRoom, name, exitRoom } = useRoom();
  const isMobile = useMediaQuery("md");

  const { headline, icon, onGoBack } = useMemo(() => {
    let headline = title;
    let icon = SPACE_ICON[spaceType.toLocaleUpperCase()];
    let onGoBack = null;
    if (receiver) {
      icon = faUser;
      headline = searchParams.get(SearchParams.MEMBER_NAME) ?? "";
      onGoBack = () => router.push(pathName.replace(receiver, ""));
    } else if (isRoom) {
      icon = faDoorOpen;
      headline = name;
      onGoBack = exitRoom!;
    }
    return { headline, icon, onGoBack };
  }, [
    exitRoom,
    isRoom,
    name,
    pathName,
    receiver,
    router,
    searchParams,
    spaceType,
    title,
  ]);

  return (
    <header className={styles.header}>
      <h3>
        {onGoBack && (
          <IconButton
            icon={faArrowLeft}
            variant="fade"
            onClick={onGoBack}
            className="mr-20"
          />
        )}
        <Icon icon={icon} size={20} color="#fd5109" />
        {headline || <Skeleton width={300} />}
      </h3>
      {!isMobile && (
        <Menu items={[{ title: "Archive", icon: faHome }]}>
          <IconButton icon={faEllipsisV} variant="fade" />
        </Menu>
      )}
    </header>
  );
};

export default ThreadHeader;
