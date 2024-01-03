"use client";

import { useMutation } from "@apollo/client";
import { faShareNodes } from "@fortawesome/pro-light-svg-icons";
import { useUser } from "context/Auth.context";
import Publish from "utils/publish";
import Link from "next/link";
import React from "react";

import styles from "./Community.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { JOIN_SPACE } from "@graphql/space.graphql";

interface CommunityProps {
  id: string;
  name?: string;
  members?: number;
  image?: Image;

  /** To show join button */
  join?: boolean;
  /** For embed version the height and width will be 100% of the screen */
  embed?: boolean;
}
const CommunityCard: React.FC<CommunityProps> = (props) => {
  const { id: userId } = useUser();
  const { id, name, members, join, image } = props;

  //@ts-ignore
  const [joinSpace, joinState] = useMutation(JOIN_SPACE);

  const onJoin = async () => {
    // Should update the member number after joining
    await Publish({
      mutate: joinSpace,
      state: joinState,
      variables: {
        userId,
        spaceId: id,
      },
      success: `Joined ${name} successfully`,
    });
  };

  return (
    <Link href={join ? `/spaces/${id}/meetups` : ""}>
      <div className={styles.community}>
        <div className={styles.community__hero}>
          <img src={image?.url || "/background/smoothies.jpg"} alt="Card" />
          {!join && (
            <button className={styles.action__join} onClick={onJoin}>
              Join
            </button>
          )}
          <IconButton className={styles.action__share} icon={faShareNodes} variant="white" size={30} />
        </div>
        <div className={styles.community__content}>
          <span>{members} Members</span>
          <h5>{name}</h5>
        </div>
      </div>
    </Link>
  );
};
CommunityCard.defaultProps = {
  name: "30 Days Blending Challenge",
  members: 0,
  join: false,
};

export default CommunityCard;
