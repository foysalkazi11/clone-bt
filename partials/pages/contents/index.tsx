"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faChevronDown, faFilter } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useMemo, useState } from "react";
import { useQuery } from "@apollo/client";

import styles from "./index.module.scss";
import { GET_CONTENTS } from "@graphql/contents.graphql";
import { useSpace } from "context/Space.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useRoom } from "context/Room.context";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import ContentList from "@atomic/templates/contents/ContentList.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import { MediaTypeEnum, FileBundleSortEnum } from "@type/graphql";
import useFilterContent from "hooks/api/useFilterContent";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import { useParams, useSearchParams } from "next/navigation";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import FilterByTags from "../archive/partials/filterByTags/FilterByTags.component";

interface ContentProps {
  // loading: boolean;
  // contents: Content[];
  // observer: (node: any) => (() => void | undefined) | undefined;
  // contentFrom?: "archive" | "pageContent";
  // onAvatarClick?: (value: string) => void;
  // onFileIconClick?: (value: string, mediaType: MediaTypeEnum) => void;
  // toggleShelf?: any;
  contentListContainerClassName?: string;
}
const Contents = (props: ContentProps) => {
  const { contentListContainerClassName = "" } = props;
  const { id } = useSpace();
  const { slug: room } = useRoom();
  const { profile } = useParams<{ profile: string }>();
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");

  const [searchTerm, setSearchTerm] = useState("");
  // const [mediaType, setMediaType] = useState<MediaTypeEnum>(MediaTypeEnum.All);
  // const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
  //   FileBundleSortEnum.NewFirst,
  // );

  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const query = useDebounce(searchTerm, 1000);

  const { scheduleMeetId } = useMeetupContext();

  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      limit: 20,
      space: id,
      room,
      searchTerm: query,
      mediaType: mediaFilterCriteria.mediaType,
      chatId: profile || chatId,
      nextToken: null,
      meetId: scheduleMeetId,
      sortBy: mediaFilterCriteria.sortBy,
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
    <Fragment>
      <Actionbar
        hasSearch
        title="Contents"
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
      >
        {/* <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        /> */}
      </Actionbar>
      <div className={styles.wrapper}>
        <header className={styles.actions}>
          <span>{data?.listUserFileBundle.mediaData.length} Results</span>
          <Menu placement="bottom-end" items={menuItems}>
            <button className={styles.actions__filter}>
              <div>
                <Icon
                  icon={
                    menuItems.find(
                      (menu) => menu.value === mediaFilterCriteria.mediaType,
                    )?.icon || faFilter
                  }
                  size={15}
                  className="mr-2"
                  color="primary"
                />
                {capitalizeFirstLetter(
                  mediaFilterCriteria.mediaSelectedType.toLowerCase(),
                ) ||
                  capitalizeFirstLetter(
                    mediaFilterCriteria.mediaType.toLowerCase(),
                  )}
              </div>
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <div className="flex items-center gap-2">
            {/* <FilterByTags
              archiveId={archiveId}
              onSelectTag={(value) => updateFilterCriteria("tags", value)}
              isActiveTag={(value) => mediaFilterCriteria.tags.includes(value)}
              activeTagLength={mediaFilterCriteria.tags.length}
            /> */}
            <SortBy
              sortBy={mediaFilterCriteria.sortBy}
              onChange={(sortBy) => updateFilterCriteria("sortBy", sortBy)}
            />
          </div>
        </header>
        <ContentList
          loading={loading}
          observer={observer}
          contents={data?.listUserFileBundle.mediaData ?? []}
          onAvatarClick={(value) => updateFilterCriteria("userId", value)}
          onFileIconClick={(value, mediaType) => {
            if (mediaType !== "FILE") {
              updateFilterCriteria("mediaType", mediaType);
            } else {
              updateFilterCriteria("fileType", value);
            }
          }}
          contentFrom="pageContent"
          containerClassName={contentListContainerClassName}
        />
      </div>
    </Fragment>
  );
};

export default Contents;
