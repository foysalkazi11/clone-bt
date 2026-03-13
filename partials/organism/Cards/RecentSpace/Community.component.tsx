"use client";

import {
  faDoorOpen,
  faInfo,
  faShareNodes,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";

import styles from "./Community.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import routes from "routes";
import {
  EntityEnum,
  GetAllRecentSpacesQuery,
  GetSharedSpacesQuery,
  SpaceType,
} from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import Tippy from "library/tippy";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import getSpaceImage from "utils/image/getSpaceImage";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import useHover from "hooks/interface/useHover";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faSpaceNofill } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

interface CommunityProps {
  entity: GetAllRecentSpacesQuery["getAllRecentEntities"]["spaces"][number];
  /** For embed version the height and width will be 100% of the screen */
  embed?: boolean;
}
const CommunityCard = (props: CommunityProps) => {
  const { entity } = props;
  const { slug, name, image, memberCount, entityType, space } = entity;
  const navigation = useNavigation();
  const [ref, hover] = useHover();
  const cardRoute = React.useMemo(() => {
    let route = "";
    if (props.entity.entityType === EntityEnum.Room) {
      route = navigation.toSpace({
        space: space?.slug,
        page: routes.library.rooms,
        extension: [slug, routes.library.stream],
      });
    }
    if (props.entity.entityType === EntityEnum.Space) {
      route = navigation.toSpace({
        space: slug,
        page: routes.library.stream,
      });
    }
    return route;
  }, [navigation, props.entity.entityType, slug, space?.slug]);
  return (
    <Link href={cardRoute} className={styles.community} ref={ref}>
      <article className={styles.community__hero}>
        <Tippy
          content={`${name} (${capitalizeFirstLetter(entityType?.toLowerCase() || "")})`}
        >
          <span style={{ display: "inline-block" }}>
            <img
              src={image?.url || getSpaceImage(SpaceType.Community)}
              alt="Card"
            />
          </span>
        </Tippy>
        {hover && (
          <Tippy content={space?.description}>
            <span style={{ display: "inline-block" }}>
              <IconButton
              variant="white"
              icon={faInfo}
              className={"absolute top-2 right-2"}
              size={20}
              iconSize={14}
            />
            </span>
          </Tippy>
        )}
      </article>

      <footer className={styles.community__content}>
        <span>{memberCount} Members</span>
        <div className="flex items-center gap-2">
          <Icon
            icon={
              //@ts-ignore
              entity?.entityType
                ? //@ts-ignore
                  entity.entityType === EntityEnum.Room
                  ? faDoorOpen
                  : faSpaceNofill
                : faSpaceNofill
            }
          />{" "}
          <h5>{name}</h5>
        </div>
      </footer>
    </Link>
  );
};

export default CommunityCard;

const CommunityCardSkeleton = () => {
  return <Skeleton className={styles.skeletonCard} />;
};

CommunityCard.Skeleton = CommunityCardSkeleton;

type SpaceCardSmallProps = {
  entity:
    | GetSharedSpacesQuery["getSharedSpaces"]["spaces"][number]
    | GetAllRecentSpacesQuery["getAllRecentEntities"]["spaces"][number];
};
export const SpaceCardSmall = (props: SpaceCardSmallProps) => {
  const { entity } = props;
  const { slug, name, _id, spaceType } = entity;
  const navigation = useNavigation();
  const [ref, hover] = useHover();
  const cardRoute = React.useMemo(() => {
    let route = "";
    //@ts-ignore
    if (entity?.entityType) {
      //@ts-ignore
      if (entity?.entityType === EntityEnum.Room) {
        route = navigation.toSpace({
          space: slug,
          page: routes.library.rooms,
          extension: [slug, routes.library.participants],
          keepContext: true,
        });
      }
      //@ts-ignore
      if (entity.entityType === EntityEnum.Space) {
        route = navigation.toSpace({
          space: slug,
          page: routes.library.participants,
          keepContext: true,
        });
      }
    } else {
      route = navigation.toSpace({
        space: slug,
        page: routes.library.participants,
      });
    }

    return route;
    //@ts-ignore
  }, [entity?.entityType, navigation, slug]);
  //@ts-ignore
  const spaceImage = entity?.spaceImage || entity?.image;
  //@ts-ignore
  const description = entity?.description || entity?.space?.description;
  return (
    <Link href={cardRoute} className={styles.community} ref={ref}>
      <article className={styles.community__heroSmallCard}>
        <Tippy content={`${name} `}>
          <span style={{ display: "inline-block" }}>
            <img
              src={spaceImage?.url || getSpaceImage(SpaceType.Community)}
              alt="Card"
            />
          </span>
        </Tippy>
        {hover && (
          <Tippy content={description}>
            <span style={{ display: "inline-block" }}>
              <IconButton
                variant="white"
                icon={faInfo}
                className={"absolute top-2 right-2"}
                size={20}
                iconSize={14}
              />
            </span>
          </Tippy>
        )}
      </article>

      <footer className={styles.community__contentSmallCard}>
        {/* <span>{memberCount} Members</span> */}
        <div className="flex items-center gap-2">
          <Icon
            icon={
              //@ts-ignore
              entity?.entityType
                ? //@ts-ignore
                  entity.entityType === EntityEnum.Room
                  ? faDoorOpen
                  : faSpaceNofill
                : faSpaceNofill
            }
          />{" "}
          <span className="text-[12px]">{name}</span>
        </div>
      </footer>
    </Link>
  );
};
