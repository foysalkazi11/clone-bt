import React, { Fragment, useEffect, useState } from "react";
import styles from "../index.module.scss";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useParams } from "next/navigation";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import { userStatus } from "hooks/api/useActivitiyStatus";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { UPDATE_LAST_SPACE_ACCESS } from "@graphql/space.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import routes from "routes";
import { FileBundleSortEnum } from "@type/graphql";
import { ListSkeleton, GridSkeleton } from "./Skeleton.component";
import { List, Grid } from "./View.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import ToggleGridAndList from "@atomic/atoms/ToggleGridAndList/ToggleGridAndList.component";
import useGetAllSpaceMembers from "hooks/api/useGetAllSpaceMembers";
import useGetUserOnlineStatue from "hooks/api/user/useGetUserOnlineStatus";

const ParticipantList = (props: { searchTerm: string }) => {
  const { searchTerm } = props;
  const params = useParams();
  const { id } = useSpace();
  const { slug: roomId = "" } = useRoom();
  const [showGridView, setShowGridView] = useState(true);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  const status = useGetUserOnlineStatue();
  const space = params?.space as string;

  const { data, loading, onFetchMore } = useGetAllSpaceMembers(
    searchTerm,
    sortBy,
  );
  const [updateLastSpaceAccess] = useMutation(UPDATE_LAST_SPACE_ACCESS);

  const observer = useIntersectionObserver(() => onFetchMore());
  //`space/home/settings/participants?space=${id}`

  let participantsRoute = routes.settings.space.participants;
  if (params?.space !== "home") {
    participantsRoute = participantsRoute + `?space=${params.space}`;
  }

  useEffect(() => {
    if (space && space !== "home") {
      updateLastSpaceAccess({ variables: { spaceId: space } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      <header className={styles.actions}>
        <span>
          {!loading ? (
            `${data?.getAllMembersOfASpace?.total} Results`
          ) : (
            <Skeleton width={80} />
          )}
        </span>
        <ToggleGridAndList
          showGridView={showGridView}
          setShowGridView={setShowGridView}
        />

        <SortBy sortBy={sortBy} onChange={setSortBy} />
      </header>

      <section className={styles.container}>
        {showGridView ? (
          <ul
            className={`grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4  gap-2 ${styles.list}`}
          >
            {loading ? (
              <GridSkeleton />
            ) : (
              data?.getAllMembersOfASpace?.users.map(
                ({ member, postCount }, index) => (
                  <li
                    key={member!._id}
                    className="relative"
                    ref={
                      index + 1 === data?.getAllMembersOfASpace?.users.length
                        ? observer
                        : null
                    }
                  >
                    <Grid
                      {...member}
                      postCount={postCount}
                      onlineStatus={status}
                    />
                  </li>
                ),
              )
            )}
          </ul>
        ) : (
          <ul className={styles.list}>
            {loading ? (
              <ListSkeleton />
            ) : (
              data?.getAllMembersOfASpace?.users.map(
                ({ member, postCount }, index) => (
                  <li
                    key={member!._id}
                    ref={
                      index + 1 === data?.getAllMembersOfASpace?.users.length
                        ? observer
                        : null
                    }
                  >
                    <List
                      {...member}
                      postCount={postCount}
                      onlineStatus={status}
                    />
                  </li>
                ),
              )
            )}
          </ul>
        )}
      </section>
    </Fragment>
  );
};

export default ParticipantList;
