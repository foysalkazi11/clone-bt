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
import { GET_CONTENTS } from "@graphql/files.graphql";
import { useSpace } from "context/Space.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useRoom } from "context/Room.context";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import ContentList from "@atomic/templates/contents/ContentList.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import Menu from "@atomic/atoms/Menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";

const Contents = () => {
  const { id } = useSpace();
  const { slug: room } = useRoom();

  const [searchTerm, setSearchTerm] = useState("");
  const [mediaType, setMediaType] = useState<MediaTypeEnum>(MediaTypeEnum.All);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      input: {
        limit: 10,
        space: id,
        room,
        nextToken: null,
        filter: {
          searchTerm,
          mediaType,
        },
        sortBy,
      },
    },
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.listUserFileBundle.nextToken !== "";
    if (data.listUserFileBundle && hasMoreData) {
      fetchMore({
        variables: {
          input: {
            nextToken: data.listUserFileBundle.nextToken,
          },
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
          <Menu
            placement="bottom-end"
            items={[
              {
                title: "All",
                icon: faSquareList,
                handler: () => setMediaType(MediaTypeEnum.All),
              },
              {
                title: "Image",
                icon: faImage,
                handler: () => setMediaType(MediaTypeEnum.Image),
              },
              {
                title: "File",
                icon: faFile,
                handler: () => setMediaType(MediaTypeEnum.File),
              },
              {
                title: "Links",
                icon: faLink,
                handler: () => setMediaType(MediaTypeEnum.Link),
              },
              {
                title: "Blogs",
                icon: faMessagePen,
                handler: () => setMediaType(MediaTypeEnum.Blog),
              },
            ]}
          >
            <button className={styles.actions__filter}>
              {mediaType.toLowerCase()}
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <SortBy onChange={(sortBy) => setSortBy(sortBy)} sortBy={sortBy} />
        </header>
        <ContentList
          loading={loading}
          observer={observer}
          contents={data?.listUserFileBundle.mediaData ?? []}
        />
      </div>
    </Fragment>
  );
};

export default Contents;
