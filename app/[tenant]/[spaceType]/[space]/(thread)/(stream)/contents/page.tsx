"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faArrowDownArrowUp,
  faChevronDown,
  faFile,
  faImage,
  faLink,
  faMessagePen,
  faSearch,
  faSquareList,
} from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";
import { useQuery } from "@apollo/client";

import styles from "./page.module.scss";
import { GET_CONTENTS } from "@graphql/contents.graphql";
import { useSpace } from "context/Space.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useRoom } from "context/Room.context";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import ContentList from "@atomic/templates/contents/ContentList.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import useFilterContent from "hooks/api/useFilterContent";

const Contents = () => {
  const { id } = useSpace();
  const { slug: room } = useRoom();
  const [searchTerm, setSearchTerm] = useState("");
  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const query = useDebounce(searchTerm, 1000);

  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      limit: 5,
      space: id,
      room,
      mediaType: mediaFilterCriteria.mediaType,
      searchTerm: query,
      sortBy: mediaFilterCriteria.sortBy,
      nextToken: null,
      userId: mediaFilterCriteria.userId,
      fileType: mediaFilterCriteria.fileType,
    },
    fetchPolicy: "cache-and-network",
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
    <Fragment>
      <Actionbar hasSearch title="Contents">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
      </Actionbar>
      <div className={styles.wrapper}>
        <header className={styles.actions}>
          <span>{data?.listUserFileBundle.mediaData.length} Results</span>
          <Menu placement="bottom-end" items={menuItems}>
            <button className={styles.actions__filter}>
              {mediaFilterCriteria.mediaType.toLowerCase()}
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <SortBy
            onChange={(sortBy) => updateFilterCriteria("sortBy", sortBy)}
            sortBy={mediaFilterCriteria.sortBy}
          />
        </header>
        <ContentList
          loading={loading}
          observer={observer}
          contents={data?.listUserFileBundle.mediaData ?? []}
          onAvatarClick={(value) => updateFilterCriteria("userId", value)}
          onFileIconClick={(value) => updateFilterCriteria("fileType", value)}
        />
      </div>
    </Fragment>
  );
};

export default Contents;
