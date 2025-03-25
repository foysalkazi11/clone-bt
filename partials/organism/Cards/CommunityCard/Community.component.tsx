"use client";
import { useMutation } from "@apollo/client";
import {
  faDoorOpen,
  faInfo,
  faShareNodes,
} from "@fortawesome/pro-light-svg-icons";
import { useUser } from "context/Auth.context";
import React, { useState } from "react";
import styles from "./Community.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  GET_ALL_SPACES,
  GET_MY_SPACES,
  GET_MY_SPACE_COUNT,
  JOIN_SPACE,
} from "@graphql/space.graphql";
import { useRouter } from "next/navigation";
import routes from "routes";
import { toastError } from "library/toast";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { SpaceFragment } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import Tippy from "library/tippy";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import getSpaceImage from "utils/image/getSpaceImage";
import { useTenant } from "context/Tenant.context";
import useHover from "hooks/interface/useHover";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faSpaceNofill } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

interface CommunityProps {
  space: SpaceFragment & {
    members?: any;
  };
  /** For embed version the height and width will be 100% of the screen */
  embed?: boolean;
  spaceCardType?: "recent" | "user" | "global";
}
const CommunityCard = (props: CommunityProps) => {
  const { space, spaceCardType = "user" } = props;
  const { _id, slug, name, spaceType, image, members } = space;

  const { slug: tenant } = useTenant();
  const { id: userId } = useUser();
  const router = useRouter();
  const navigation = useNavigation();
  const [joining, setJoining] = useState(false);
  const [ref, hover] = useHover();
  const [joinSpace] = useMutation(JOIN_SPACE, {
    update(cache) {
      // Updating my space count
      cache.updateQuery({ query: GET_MY_SPACE_COUNT }, (prevCount) => {
        const count = prevCount?.getMySpacesCount ?? 0;
        return {
          ...prevCount,
          getMySpacesCount: count + 1,
        };
      });
      // Updating my space list
      cache.updateQuery({ query: GET_MY_SPACES }, (prevSpaces) => {
        if (!prevSpaces) return prevSpaces;

        const isExisting = prevSpaces?.getMySpaces?.some(
          (space) => space?._id === _id,
        );
        if (isExisting) return prevSpaces;

        return {
          ...prevSpaces,
          getMySpaces: [...(prevSpaces?.getMySpaces ?? []), space],
        };
      });
      // Removing the current joined space from the global space cache
      cache.updateQuery({ query: GET_ALL_SPACES }, (prevSpaces) => {
        const filterSpace =
          prevSpaces?.getAllSpaces.spaces!?.filter(
            (space) => space?._id !== _id,
          ) ?? [];
        return {
          ...prevSpaces,
          getAllSpaces: {
            spaces: filterSpace,
            total: filterSpace.length,
          },
        };
      });
    },
  });

  const onJoin = async () => {
    setJoining(true);
    if (!userId) return router.push(navigation.toTenant("login"));
    try {
      await joinSpace({
        variables: {
          spaceId: slug,
        },
      });
      router.push(`/${tenant}/${slug}/${routes.library.stream}`);
    } catch (error: any) {
      setJoining(false);
      toastError(error.message || "Error joining space: ", error.message);
    }
  };

  if (spaceCardType === "recent") {
    return (
      <Link
        href={`/${tenant}/${slug}/${routes.library.stream}`}
        className={styles.community}
        ref={ref}
      >
        <div className={styles.community__hero}>
          <Tippy content={name}>
            <img src={image?.url || getSpaceImage(spaceType)} alt="Card" />
          </Tippy>
          <IconButton
            className={styles.action__share}
            icon={faShareNodes}
            variant="white"
            size={30}
          />
          {hover && (
            <Tippy content={space?.description}>
              <IconButton
                variant="white"
                icon={faInfo}
                className={"absolute top-2 right-2"}
                size={20}
                iconSize={14}
              />
            </Tippy>
          )}
        </div>

        <div className={styles.community__content}>
          <span className="text-small">{members.length ?? 0} Members</span>
          <div className="flex items-center gap-2">
            <Icon
              icon={
                //@ts-ignore
                space?.entityType
                  ? //@ts-ignore
                    space.entityType === EntityEnum.Room
                    ? faDoorOpen
                    : faSpaceNofill
                  : faSpaceNofill
              }
            />{" "}
            <h5 className="headingFive">{name}</h5>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className={styles.community} ref={ref}>
      <div className={styles.community__hero}>
        <Tippy content={name}>
          <img src={image?.url || getSpaceImage(spaceType)} alt="Card" />
        </Tippy>
        <button className={styles.action__join} onClick={onJoin}>
          {joining ? <Spinner size={20} dense="10" /> : "Join"}
        </button>
        <IconButton
          className={styles.action__share}
          icon={faShareNodes}
          variant="white"
          size={30}
        />
        {hover && (
          <Tippy content={space?.description}>
            <IconButton
              variant="white"
              icon={faInfo}
              className={"absolute top-2 right-2"}
              size={20}
              iconSize={14}
            />
          </Tippy>
        )}
      </div>
      <div className={styles.community__content}>
        <span className="text-small">{members.length ?? 0} Members</span>
        <div className="flex items-center gap-2">
          <Icon
            icon={
              //@ts-ignore
              space?.entityType
                ? //@ts-ignore
                  space.entityType === EntityEnum.Room
                  ? faDoorOpen
                  : faSpaceNofill
                : faSpaceNofill
            }
          />{" "}
          <h5 className="headingFive">{name}</h5>
        </div>
      </div>
    </article>
  );
};

export default CommunityCard;

const CommunityCardSkeleton = () => {
  return <Skeleton className={styles.skeletonCard} />;
};

CommunityCard.Skeleton = CommunityCardSkeleton;
