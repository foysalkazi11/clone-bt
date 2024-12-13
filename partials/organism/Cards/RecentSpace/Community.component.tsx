"use client";

import { faShareNodes } from "@fortawesome/pro-light-svg-icons";
import React from "react";

import styles from "./Community.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import routes from "routes";
import { EntityEnum, GetAllRecentSpacesQuery, SpaceType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import Tippy from "library/tippy";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import getSpaceImage from "utils/image/getSpaceImage";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

interface CommunityProps {
  entity: GetAllRecentSpacesQuery["getAllRecentEntities"]["spaces"][number];
  /** For embed version the height and width will be 100% of the screen */
  embed?: boolean;
}
const CommunityCard = (props: CommunityProps) => {
  const { entity } = props;
  const { slug, name, image, memberCount, entityType, space } = entity;
  const navigation = useNavigation();
  const cardRoute = React.useMemo(() => {
    let route = "";
    if (props.entity.entityType === EntityEnum.Room) {
      route = navigation.toSpace({
        space: space?.slug,
        page: routes.library.rooms,
        extension: [slug, routes.library.participants],
      });
    }
    if (props.entity.entityType === EntityEnum.Space) {
      route = navigation.toSpace({
        space: slug,
        page: routes.library.participants,
      });
    }
    return route;
  }, []);
  return (
    <Link href={cardRoute} className={styles.community}>
      <Tippy
        content={`${name} (${capitalizeFirstLetter(entityType?.toLowerCase() || "")})`}
      >
        <div className={styles.community__hero}>
          <img
            src={image?.url || getSpaceImage(SpaceType.Community)}
            alt="Card"
          />
          <IconButton
            className={styles.action__share}
            icon={faShareNodes}
            variant="white"
            size={30}
          />
        </div>
      </Tippy>
      <div className={styles.community__content}>
        <span className="text-small">{memberCount} Members</span>
        <h5 className="headingFive">{name}</h5>
      </div>
    </Link>
  );
};

export default CommunityCard;

const CommunityCardSkeleton = () => {
  return <Skeleton className={styles.skeletonCard} />;
};

CommunityCard.Skeleton = CommunityCardSkeleton;
