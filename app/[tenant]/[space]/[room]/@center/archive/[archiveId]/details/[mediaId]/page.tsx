"use client";

import { useQuery } from "@apollo/client";
import Viewer, {
  EmbedViewer,
} from "@atomic/molecules/Docviewer/Viewer.component";
import { GET_CONTENT_BY_ID } from "@graphql/contents.graphql";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import React, { useEffect } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useGetAMediaData from "hooks/interface/useGetAMediaData";

const DetailsCenter = ({ params }: { params: { mediaId: string } }) => {
  const { mediaId } = params;
  const { left, right, toggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  // const { data } = useQuery(GET_CONTENT_BY_ID, {
  //   variables: {
  //     mediaId,
  //   },
  //   onCompleted() {
  //     toggle("left");
  //   },
  // });
  const { media, thumbnail, icon, userName, userImage, data, loading } =
    useGetAMediaData(mediaId);

  const isMd = useMediaQuery("md");

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          <EmbedViewer
            content={{ ...data?.getAMediaData!, contentFrom: "archive" }}
            contentFrom="archive"
            show={false}
            onShow={() => {}}
            onHide={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default DetailsCenter;
