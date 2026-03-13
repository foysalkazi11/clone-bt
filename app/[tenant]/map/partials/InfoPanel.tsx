"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import Panel from "@atomic/molecules/Panel/Panel.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faInfoCircle, faTimes } from "@fortawesome/pro-solid-svg-icons";
import Link from "next/link";
import React, { useState } from "react";
import styles from "../page.module.scss";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Post from "@atomic/molecules/Post/Post.component";
import { GET_ROOM } from "@graphql/room.graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import { useParams } from "next/navigation";
export type InfoPanelContext = {
  space: string;
  room: string;
};
interface InfoPanelProps {
  show: boolean;
  params: InfoPanelContext | null;
  onShow: () => void;
  onClose: () => void;
}
const InfoPanel = (props: InfoPanelProps) => {
  const params = useParams<Params>();
  const { show, onShow, onClose } = props;
  const isSpace = params && params?.space !== "" && params?.room === "";
  const isRoom = params && params?.room !== "";
  const navigation = useNavigation();
  const [info, setInfo] = useState({
    title: "",
    description: "",
    image: "",
    link: "",
    participants: 0,
  });
  useQuery(GET_SPACE_BY_ID, {
    variables: {
      spaceId: params?.space!,
    },
    skip: !isSpace,
    onCompleted(data) {
      if (!data) return;
      const space = data?.getSpaceById;
      setInfo({
        title: space.name,
        description: space.description || "",
        image: space.image?.url || "",
        link: navigation.toSpace({
          space: params?.space,
          page: routes.library.participants,
        }),
        participants: 0,
      });
      onShow();
    },
  });
  useQuery(GET_ROOM, {
    variables: {
      input: {
        spaceId: params?.space,
        spaceRoomId: params?.room!,
      },
    },
    skip: !isRoom,
    onCompleted: (data) => {
      if (!data) return;
      const room = data?.getSpaceRoomById;
      setInfo({
        title: room.name,
        description: room.description || "",
        image: room.roomImage?.url || "",
        link: navigation.toSpace({
          space: params?.space,
          page: routes.library.rooms,
          extension: [params?.room!, routes.library.participants],
        }),
        participants: room.participantCount || 0,
      });
      onShow();
    },
  });
  const { data: posts } = useQuery(GET_SPACE_MESSAGES, {
    variables: {
      nextToken: "",
      space: params?.space || "home",
      room: params?.room!,
    },
    skip: !params,
  });

  return (
    <Panel
      open={show}
      direction="right"
      always={false}
      float={false}
      showFloatButton={false}
      icon={faInfoCircle}
      className={styles.info}
    >
      <Actionbar
        title={info.title}
        titlePrefix={
          <Icon icon={faInfoCircle} className="mr-2" color="primary" />
        }
      >
        <IconButton
          icon={faTimes}
          variant="gray"
          onClick={onClose}
          size={24}
          iconSize={14}
        />
      </Actionbar>
      <div className={styles.panel}>
        <section className={styles.panel__hero}>
          {info.image && <img src={info.image} alt="" />}
          <p>{info.description}</p>
          <Link href={info.link}>Visit Now</Link>
        </section>
        <section className={styles.panel__info}>
          <div>
            <h5>Total Participants</h5>
            <span>{info.participants}</span>
          </div>
          <div>
            <h5>Active Participants</h5>
            <span>0</span>
          </div>
        </section>
        <section>
          <Tabs
            centered
            ariaLabel="Latest Data from Participants"
            tabs={[
              {
                label: "Recent Post",
                content: (
                  <div className={styles.latestPostContainer}>
                    {posts?.listMessagesForSpace.items.map((post) => (
                      <Post key={post._id} {...post} hasActions={false} />
                    ))}
                  </div>
                ),
              },
              {
                label: "Meetups",
                content: <h1>Meetups</h1>,
              },
            ]}
          />
        </section>
      </div>
    </Panel>
  );
};

export default InfoPanel;
