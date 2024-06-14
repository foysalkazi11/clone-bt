"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment, useEffect, useState } from "react";

import styles from "./page.module.scss";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faTableCellsLarge,
  faBars,
  faArrowDownArrowUp,
} from "@fortawesome/pro-light-svg-icons";

import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { useSpace } from "context/Space.context";
import { List, Grid } from "./partials/View.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Link from "next/link";
import { Member } from "@type/graphql";
import routes from "routes";
import { userStatus } from "hooks/api/useActivitiyStatus";
import { UPDATE_LAST_SPACE_ACCESS } from "@graphql/space.graphql";
import { faUserGear } from "@fortawesome/pro-regular-svg-icons";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { GridSkeleton, ListSkeleton } from "./partials/Skeleton.component";
import { useRoom } from "context/Room.context";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const { id } = useSpace();
  const { slug: roomId, isRoom } = useRoom();
  const [showList, setShowList] = useState(false);
  const [page, setPage] = useState(1);

  const status = useReactiveVar(userStatus);
  const space = params?.space;

  const { data, loading, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: page,
      spaceId: id,
      roomId,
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
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Participants" onSearch={() => {}}>
          {!isRoom && (
            <Link href={participantsRoute}>
              <IconButton variant="outline" icon={faUserGear} />
            </Link>
          )}
        </Actionbar>

        <div className={styles.wrapper}>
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
            <button>
              <Icon icon={faArrowDownArrowUp} size={15} /> Sort
            </button>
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
                          index + 1 ===
                          data?.getAllMembersOfASpace?.users.length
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
                          index + 1 ===
                          data?.getAllMembersOfASpace?.users.length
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
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ParticipantsPage;
