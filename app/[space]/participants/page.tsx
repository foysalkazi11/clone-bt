"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { useCallback, useRef, useState } from "react";

import styles from "./page.module.scss";
import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTableCellsLarge, faBars, faArrowDownArrowUp } from "@fortawesome/pro-light-svg-icons";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { useSpace } from "hooks/useSpace";
import { List, Grid } from "./partials/View.component";

const ParticipantsPage = () => {
  const { id } = useSpace();
  const [showList, setShowList] = useState(false);
  const [page, setPage] = useState(1);

  const { data, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: page,
      spaceId: id,
    },
  });

  const observer = useRef<IntersectionObserver>();
  const lastParticipantRef = useCallback(
    (node: HTMLLIElement) => {
      // If no HTML element passed
      if (!node) return;

      // // Disabling the previous observer as we would be installing new observer
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        const firstEl = entries[0];
        const hasFetchedAll = data?.getAllMembersOfASpace?.users.length === data?.getAllMembersOfASpace?.total;

        if (firstEl.isIntersecting && !hasFetchedAll) {
          fetchMore({ variables: { page: page + 1 } }).then(() => {
            setPage((prev) => prev + 1);
          });
        }
      });

      // Observing the oldest message
      observer.current.observe(node);
    },
    [data, fetchMore, page],
  );

  return (
    <SpaceWrapper>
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
              {data?.getAllMembersOfASpace?.users.map(({ member }, index) => (
                <li
                  key={member._id}
                  ref={index + 1 === data?.getAllMembersOfASpace?.users.length ? lastParticipantRef : null}
                >
                  <List {...member} />
                </li>
              ))}
            </ul>
          ) : (
            <ul className={styles.participants}>
              {data?.getAllMembersOfASpace?.users.map(({ member }, index) => (
                <li
                  key={member._id}
                  ref={index + 1 === data?.getAllMembersOfASpace?.users.length ? lastParticipantRef : null}
                >
                  <Grid {...member} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </SpaceWrapper>
  );
};

export default ParticipantsPage;
