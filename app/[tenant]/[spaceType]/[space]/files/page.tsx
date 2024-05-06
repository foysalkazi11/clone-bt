"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faCommentLines, faInfo, faSearch } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useQuery } from "@apollo/client";
import { GET_FILES } from "@graphql/files.graphql";
import { useSpace } from "hooks/useSpace";
import { FilesQuery } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-solid-svg-icons";
import Link from "next/link";
import routes from "routes";
import getDateDistance from "utils/date/getDateDistance";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const Files = () => {
  const { id } = useSpace();
  const { data } = useQuery(GET_FILES, {
    variables: {
      input: {
        limit: 10,
        space: id,
      },
    },
  });

  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const onShowImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Files">
          <IconButton icon={faSearch} />
        </Actionbar>
        <Modal className={styles.preview} show={showImage} hideModal={() => setShowImage(false)}>
          <img src={image} alt="" />
        </Modal>
        <section className={styles.files}>
          {data?.listUserImages &&
            data?.listUserImages.images &&
            data?.listUserImages.images.map((file) => (
              <File key={file.image?.hash} {...file} onShowImage={onShowImage} />
            ))}
        </section>
      </div>
    </SpaceWrapper>
  );
};

type TFile = FilesQuery["listUserImages"]["images"][number];
interface FileProps extends TFile {
  onShowImage: (image: string) => void;
}
const File = (props: FileProps) => {
  const { image, senderInfo, roomInfo, spaceInfo, createdAt, onShowImage } = props;
  const { tenant } = useSpace();
  const isMobile = useMediaQuery("sm");
  const timestamp = createdAt && getDateDistance(+createdAt)?.replace("about ", "");
  return (
    <figure className={styles.file} onClick={() => onShowImage(image?.url!)}>
      <IconButton
        variant="white"
        icon={faInfo}
        className={styles.file__info}
        size={20}
        iconSize={14}
        title={spaceInfo?.name!}
      />
      <img src={image?.url ?? "/background/background.jpg"} alt="" />
      <figcaption>
        <div className={styles[`file__caption--${isMobile ? "mobile" : "desktop"}`]}>
          <Avatar src={senderInfo?.image} size="1.6rem" className="mr-10" />
          {!isMobile && <p>{timestamp}</p>}
          <span>
            <Link
              href={`/${tenant}/${spaceInfo!.slug}${roomInfo ? "/" + roomInfo.slug : ""}/${routes.library.meetups}`}
            >
              <IconButton variant="white" className="mr-5" icon={faCommentLines} size={25} iconSize={16} />
            </Link>
            <Icon icon={faImage} size={16} color="#D93227" />
          </span>
        </div>
        {isMobile && <p>{timestamp}</p>}

        {/* {isMobile ? (
          <Fragment>
          </Fragment>
        ) : (
          <div className={styles["file__caption--desktop"]}>
            <Avatar src={senderInfo?.image} size="1.6rem" className="mr-10" />
            <p>{timestamp}</p>
            <span>
              <Link
                href={`/${tenant}/${spaceInfo!.slug}${roomInfo ? "/" + roomInfo.slug : ""}/${routes.library.meetups}`}
              >
                <IconButton variant="white" className="mr-5" icon={faCommentLines} size={25} iconSize={16} />
              </Link>
              <Icon icon={faImage} size={16} color="#D93227" />
            </span>
          </div>
        )} */}
      </figcaption>
      {/* {timestamp} */}
    </figure>
  );
};

export default Files;
