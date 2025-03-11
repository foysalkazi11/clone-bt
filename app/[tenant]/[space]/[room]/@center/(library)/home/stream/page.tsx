"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import {
  faAt,
  faCommentLines,
  faLayerGroup,
  faThumbTack,
  faMessages,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faAt as faAtSolid,
  faCommentLines as faCommentLinesSolid,
  faLayerGroup as faLayerGroupSolid,
  faThumbTack as faThumbTackSolid,
  faMessages as faMessagesSolid,
} from "@fortawesome/pro-solid-svg-icons";
import React, { act, Fragment } from "react";

import styles from "./page.module.scss";
import { useRouter, useSearchParams } from "next/navigation";
import { HubMessageFilterTypeEnum } from "@type/graphql";
import Link from "next/link";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import ContentList from "@atomic/templates/contents/ContentList.component";
import { useQuery } from "@apollo/client";
import { GET_CONTENTS } from "@graphql/contents.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const Stream = () => {
  const searchParams = useSearchParams();
  const navigate = useNavigation();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";

  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <div className="flex justify-center shadow-md sticky top-0 z-10">
        <menu className="flex gap-4 lg:gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {CATEGORIES.map((category) => {
            const isActive = type === category.type;
            return (
              <Link
                key={category.title}
                href={
                  category.title === "All"
                    ? navigate.toSpace({
                        keepContext: true,
                        page: routes.library.stream,
                      })
                    : isActive
                      ? `?`
                      : `?type=${encodeURIComponent(category.type)}`
                }
                className={`flex items-center justify-center p-2 sm:p-2 ${isActive && styles.button__active} ${styles.button}`}
              >
                <Icon
                  icon={isActive ? category.active : category.icon}
                  size={20}
                  className="mr-1"
                />
                <span className="text-14 font-medium text-nowrap">
                  {category.title}
                </span>
              </Link>
            );
          })}
        </menu>
      </div>
      {type === "CONTENTS" ? <Contents /> : <SpaceThread />}
      {/* <Contents /> */}
      {/* <SpaceThread /> */}
    </Fragment>
  );
};

const Contents = () => {
  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      limit: 10,
      space: "home",
      room: "",
      searchTerm: "",
      nextToken: null,
    },
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.listUserFileBundle.nextToken !== "";
    if (data.listUserFileBundle && hasMoreData) {
      fetchMore({
        variables: {
          nextToken: data.listUserFileBundle.nextToken,
        },
      });
    }
  };
  const observer = useIntersectionObserver(onFetchMore);
  return (
    <div className={styles.contents}>
      <ContentList
        loading={loading}
        observer={observer}
        contents={data?.listUserFileBundle.mediaData ?? []}
        contentFrom="pageContent"
      />
    </div>
  );
};
export default Stream;

const CATEGORIES = [
  { title: "All", icon: faMessages, active: faMessagesSolid, type: "" },
  {
    title: "Saved Items",
    icon: faThumbTack,
    active: faThumbTackSolid,
    type: "SAVED_ITEMS",
  },
  { title: "Mentions", icon: faAt, active: faAtSolid, type: "MENTIONS" },
  {
    title: "Contents",
    icon: faLayerGroup,
    active: faLayerGroupSolid,
    type: "CONTENTS",
  },
  {
    title: "Comments",
    icon: faCommentLines,
    active: faCommentLinesSolid,
    type: "COMMENTS",
  },
];
