import React from "react";
import styles from "./View.module.scss";
import { GetAllMembersQuery } from "@type/graphql";
import { faArrowDownArrowUp, faCameraWeb, faCommentLines, faUsers } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { useSpace } from "hooks/useSpace";

type TParticipant = GetAllMembersQuery["getAllMembersOfASpace"]["users"][number]["member"];

interface IParticipants extends TParticipant {
  ref?: (node: HTMLLIElement) => void;
}

export const Grid = (props: IParticipants) => {
  const { ref, ...member } = props;
  const { id } = useSpace();
  return (
    <article ref={ref} className={styles.member}>
      <figure className={styles.member__main}>
        <img src={member.image?.url} alt={member.displayName} />
        <figcaption className={styles.member__content}>
          <h3>
            <span className={styles.status} />
            {member.displayName}
          </h3>
          <p>Austin, TX</p>
        </figcaption>
      </figure>
      <menu className={styles.member__action}>
        <Link href={`/${id}/messages/${member._id}`}>
          <IconButton size={30} variant="white" icon={faCommentLines} />
        </Link>
        <IconButton size={30} variant="white" icon={faCameraWeb} />
        <IconButton size={30} variant="white" icon={faUsers} />
      </menu>
    </article>
  );
};

export const List = (props: IParticipants) => {
  const { ref, ...member } = props;
  return (
    <article ref={ref} className={styles.list__card}>
      <img className={styles.list__image} src={member.image?.url} alt={member.displayName} />
      <div className={styles.list__content}>
        <header className={styles.list__header}>
          <h3>
            <span className={styles.status} />
            {member.displayName}
          </h3>
          <p>Austin, TX</p>
        </header>
        <menu className={styles.list__menu}>
          <IconButton size={30} variant="white" icon={faCommentLines} />
          <IconButton size={30} variant="white" icon={faCameraWeb} />
          <IconButton size={30} variant="white" icon={faUsers} />
        </menu>
      </div>
    </article>
  );
};
