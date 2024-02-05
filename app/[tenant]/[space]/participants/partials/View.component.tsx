import React from "react";
import styles from "./View.module.scss";
import { GetAllMembersQuery } from "@type/graphql";
import { faArrowDownArrowUp, faCameraWeb, faCommentLines, faUsers } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { useSpace } from "hooks/useSpace";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";

type TParticipant = GetAllMembersQuery["getAllMembersOfASpace"]["users"][number]["member"];

interface IParticipants extends TParticipant {
  ref?: (node: HTMLLIElement) => void;
}

export const Grid = (props: IParticipants) => {
  const { ref, ...member } = props;
  const { id, tenant } = useSpace();
  return (
    <article ref={ref} className={styles.member}>
      <figure className={styles.member__main}>
        <img src={member.image} alt={member.displayName} />
        <figcaption className={styles.member__content}>
          <h3>
            <span className={styles.status} />
            {member.displayName}
          </h3>
          <p>Austin, TX</p>
        </figcaption>
      </figure>
      <menu className={styles.member__action}>
        <Link href={`/${tenant}/${id}/messages/${member._id}`}>
          <IconButton size={20} icon={faCommentLines} />
        </Link>
        <IconButton size={20} icon={faCameraWeb} />
        <Link className={styles.member__badge} href={`/${tenant}/${id}/messages/${member._id}`}>
          13
        </Link>
      </menu>
    </article>
  );
};

export const List = (props: IParticipants) => {
  const { ref, ...member } = props;
  const { id, tenant } = useSpace();
  return (
    <article ref={ref} className={styles.list__card}>
      <Avatar src={member.image} />
      <div className={styles.list__content}>
        <header className={styles.list__header}>
          <h3>
            <span className={styles.status} />
            {member.displayName}
          </h3>
          <p>Austin, TX</p>
        </header>
        <menu className={styles.list__menu}>
          <Link href={`/${tenant}/${id}/messages/${member._id}`}>
            <IconButton size={20} icon={faCommentLines} />
          </Link>
          <IconButton size={20} icon={faCameraWeb} />
          <Link className={styles.list__badge} href={`/${tenant}/${id}/messages/${member._id}`}>
            13
          </Link>
        </menu>
      </div>
    </article>
  );
};
