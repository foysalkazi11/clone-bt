"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faArrowDownArrowUp, faCommentLines, faInfo, faSearch } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useQuery } from "@apollo/client";
import { GET_FILES, GET_IMAGES } from "@graphql/files.graphql";
import { useSpace } from "hooks/useSpace";
import { FilesQuery, ImagesQuery } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-solid-svg-icons";
import Link from "next/link";
import routes from "routes";
import getDateDistance from "utils/date/getDateDistance";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const Files = () => {
  const { id } = useSpace();
  const { data: files } = useQuery(GET_FILES, {
    variables: {
      input: {
        limit: 10,
        space: id,
      },
    },
  });
  const { data: images } = useQuery(GET_IMAGES, {
    variables: {
      input: {
        limit: 10,
        space: id,
      },
    },
  });

  const [display, setDisplay] = useState<"images" | "docs">("images");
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
        <div className={styles.wrapper}>
          <header className={styles.actions}>
            <span>0 Results</span>
            <menu className={styles.actions__menu}>
              <li className={display === "images" ? styles.active : ""}>
                <button onClick={() => setDisplay("images")}>Images</button>
              </li>
              <li className={display === "docs" ? styles.active : ""}>
                <button onClick={() => setDisplay("docs")}>Docs</button>
              </li>
            </menu>
            <button className={styles.actions__sort}>
              <Icon icon={faArrowDownArrowUp} size={15} /> Sort
            </button>
          </header>
          <section style={{ display: display === "images" ? "grid" : "none" }} className={styles.files}>
            {images?.listUserImages &&
              images?.listUserImages.images &&
              images?.listUserImages.images.map((image) => (
                <ImageCard key={image.image?.hash} {...image} onShowImage={onShowImage} />
              ))}
          </section>
        </div>
      </div>
    </SpaceWrapper>
  );
};

type TImage = ImagesQuery["listUserImages"]["images"][number];
interface FileProps extends TImage {
  onShowImage: (image: string) => void;
}
const ImageCard = (props: FileProps) => {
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
      </figcaption>
    </figure>
  );
};

export default Files;
