import React, { Fragment, useEffect, useState } from "react";
import styles from "../page.module.scss";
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
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faTableCellsLarge,
  faBars,
  faArrowDownArrowUp,
} from "@fortawesome/pro-light-svg-icons";
import { FileBundleSortEnum, Member } from "@type/graphql";
import { ListSkeleton, GridSkeleton } from "./Skeleton.component";
import { List, Grid } from "./View.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";

const ParticipantList = (props: { searchTerm: string }) => {
  const { searchTerm } = props;
  const params = useParams();
  const { id } = useSpace();
  const { slug: roomId = "" } = useRoom();

  const [showList, setShowList] = useState(false);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  console.log(sortBy);

  const [page] = useState(1);

  const status = useReactiveVar(userStatus);
  const space = params?.space as string;

  const { data, loading, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: page,
      spaceId: id,
      roomId,
      searchTerm,
      sortBy,
    },
  });
  const [updateLastSpaceAccess] = useMutation(UPDATE_LAST_SPACE_ACCESS);

  const onFetchMore = () => {
    if (loading || !data) return;
    const fetched = data?.getAllMembersOfASpace?.users.length;
    const total = data?.getAllMembersOfASpace?.total;
    const hasMoreData = fetched !== total && fetched <= total;
    // if (hasMoreData) {
    //   fetchMore({ variables: { page: page + 1 } }).then(() => {
    //     setPage((prev) => prev + 1);
    //   });
    // }
  };

  const observer = useIntersectionObserver(onFetchMore);
  //`space/home/settings/participants?space=${id}`

  let participantsRoute = routes.settings.space.participants;
  if (params?.space !== "home") {
    participantsRoute = participantsRoute + `?space=${params.space}`;
  }

  useEffect(() => {
    if (space && space !== "home") {
      updateLastSpaceAccess({ variables: { spaceId: space } });
    }
  }, [space, updateLastSpaceAccess]);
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
        <menu className={styles.toggle}>
          <li className={showList ? "" : styles.active}>
            <button onClick={() => setShowList(false)}>
              <Icon icon={faTableCellsLarge} size={16} />
            </button>
          </li>
          <li className={!showList ? "" : styles.active}>
            <button onClick={() => setShowList(true)}>
              <Icon icon={faBars} />
            </button>
          </li>
        </menu>
        <SortBy sortBy={sortBy} onChange={setSortBy} />
      </header>

      <section className={styles.container}>
        {showList ? (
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
                      {...(member as Member)}
                      postCount={postCount}
                      onlineStatus={status}
                    />
                  </li>
                ),
              )
            )}
          </ul>
        ) : (
          <ul className={styles.participants}>
            {loading ? (
              <GridSkeleton />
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
                    <Grid
                      {...(member as Member)}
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
