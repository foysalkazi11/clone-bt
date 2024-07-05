"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faArrowDownArrowUp, faSearch } from "@fortawesome/pro-light-svg-icons";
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
          //@ts-ignore
          sortBy,
          searchTerm,
          mediaType,
        },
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
          <button className={styles.actions__sort}>
            <Icon icon={faArrowDownArrowUp} size={15} /> Sort
          </button>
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
