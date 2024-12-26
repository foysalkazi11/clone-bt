"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faChevronDown } from "@fortawesome/pro-light-svg-icons";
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
import Menu from "@atomic/atoms/Menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import { MediaTypeEnum, FileBundleSortEnum } from "@type/graphql";
import useFilterContent from "hooks/api/useFilterContent";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import { useParams, useSearchParams } from "next/navigation";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";

const Contents = () => {
  const { id } = useSpace();
  const { slug: room } = useRoom();
  const { profile } = useParams<{ profile: string }>();
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");

  const [searchTerm, setSearchTerm] = useState("");
  const [mediaType, setMediaType] = useState<MediaTypeEnum>(MediaTypeEnum.All);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const query = useDebounce(searchTerm, 1000);

  const { meetupId, currentMeetups, isMeetup } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  const meetId = useMemo(
    () =>
      isMeetup && currentMeetup?.type === AVMeetupType.ScheduledMeeting
        ? meetupId
        : "",
    [currentMeetup?.type, isMeetup, meetupId],
  );

  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      limit: 5,
      space: id,
      room,
      searchTerm: query,
      mediaType,
      chatId: profile || chatId,
      nextToken: null,
      meetId,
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
              {capitalizeFirstLetter(
                mediaFilterCriteria.mediaSelectedType.toLowerCase(),
              ) ||
                capitalizeFirstLetter(
                  mediaFilterCriteria.mediaType.toLowerCase(),
                )}
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <SortBy onChange={(sortBy) => setSortBy(sortBy)} sortBy={sortBy} />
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
        />
      </div>
    </Fragment>
  );
};

export default Contents;
