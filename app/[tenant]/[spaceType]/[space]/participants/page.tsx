"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment, useCallback, useEffect, useRef, useState } from "react";

import styles from "./page.module.scss";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTableCellsLarge, faBars, faArrowDownArrowUp, faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { useSpace } from "hooks/useSpace";
import { List, Grid } from "./partials/View.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Link from "next/link";
import { Member } from "@type/graphql";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import routes from "routes";
import { userStatus } from "hooks/api/useActivitiyStatus";
import useEditorContent from "hooks/utils/useEditorContent";
import { UPDATE_LAST_SPACE_ACCESS } from "@graphql/space.graphql";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const { id, tenant } = useSpace();
  const { role } = useUser();
  const navigation = useNavigation();
  const [showSettings, setShowSettings] = useState(false);
  const [showList, setShowList] = useState(false);
  const [page, setPage] = useState(1);
  const router = useRouter();

  const status = useReactiveVar(userStatus);
  const space = params?.space;

  console.log({ params, searchParams });

  const { data, loading, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: page,
      spaceId: id,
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
          <Link href={participantsRoute}>
            <IconButton icon={faUserGear} size={30} iconSize={23} />
          </Link>
        </Actionbar>

        <div className={styles.wrapper}>
          <header className={styles.actions}>
            <span>{data?.getAllMembersOfASpace?.total || 0} Results</span>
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
                {data?.getAllMembersOfASpace?.users.map(({ member, postCount }, index) => (
                  <li key={member!._id} ref={index + 1 === data?.getAllMembersOfASpace?.users.length ? observer : null}>
                    <List {...(member as Member)} postCount={postCount} onlineStatus={status} />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className={styles.participants}>
                {data?.getAllMembersOfASpace?.users.map(({ member, postCount }, index) => (
                  <li key={member!._id} ref={index + 1 === data?.getAllMembersOfASpace?.users.length ? observer : null}>
                    <Grid {...(member as Member)} postCount={postCount} onlineStatus={status} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ParticipantsPage;
