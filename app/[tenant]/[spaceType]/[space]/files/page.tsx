"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faArrowDownArrowUp, faCommentLines, faEllipsisV, faInfo, faSearch } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useQuery } from "@apollo/client";
import { GET_FILES, GET_IMAGES } from "@graphql/files.graphql";
import { useSpace } from "hooks/useSpace";
import { FilesQuery, ImagesQuery } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Link from "next/link";
import routes from "routes";
import getDateDistance from "utils/date/getDateDistance";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { FILE_TYPE_ICONS } from "data/icons";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import { TFile } from "@atomic/molecules/Post/partials/File";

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

  const [display, setDisplay] = useState<"images" | "docs">("docs");

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Files">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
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
          <Images show={display === "images"} images={images?.listUserImages?.images ?? []} />
          <Docs show={display === "docs"} files={files?.listUserFiles?.files ?? []} />
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

interface ImagesProps {
  images: ImagesQuery["listUserImages"]["images"];
  show: boolean;
}
const Images = ({ show, images }: ImagesProps) => {
  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const { tenant } = useSpace();
  const isMobile = useMediaQuery("sm");

  const onShowImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  return (
    <section style={{ display: show ? "grid" : "none" }} className={styles.images}>
      <Modal className={styles.images__preview} show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" />
      </Modal>
      {images.map((item) => {
        const { image, senderInfo, roomInfo, spaceInfo, createdAt } = item;
        const timestamp = createdAt && getDateDistance(+createdAt)?.replace("about ", "");
        return (
          <figure key={image?.url} className={styles.image} onClick={() => onShowImage(image?.url!)}>
            <IconButton
              variant="white"
              icon={faInfo}
              className={styles.image__info}
              size={20}
              iconSize={14}
              title={spaceInfo?.name!}
            />
            <img src={image?.url ?? "/background/background.jpg"} alt="" />
            <figcaption>
              <h6>{image?.fileName}</h6>
              <div className={styles[`image__caption--${isMobile ? "mobile" : "desktop"}`]}>
                <Avatar src={senderInfo?.image} size="1.6rem" className="mr-10" />
                {!isMobile && <p>{timestamp}</p>}
                <span>
                  <Link href={""} className="mr-5">
                    <IconButton variant="white" icon={faCommentLines} size={25} iconSize={16} />
                  </Link>
                  <IconButton icon={faEllipsisV} size={25} iconSize={16} />
                </span>
              </div>
              {isMobile && <p>{timestamp}</p>}
            </figcaption>
          </figure>
        );
      })}
    </section>
  );
};

interface FilesProps {
  files: FilesQuery["listUserFiles"]["files"];
  show: boolean;
}

const Docs = (props: FilesProps) => {
  const { show } = props;
  const [showFile, setShowFile] = useState(false);
  const [file, setFile] = useState<TFile | null>(null);

  const onShowFile = (file: TFile) => {
    setFile(file);
    setShowFile(true);
  };

  return (
    <Fragment>
      <Modal className={styles.modal} show={showFile} hideModal={() => setShowFile(false)}>
        <Docviewer file={file} onHide={() => setShowFile(false)} />
      </Modal>
      <ul style={{ display: show ? "block" : "none" }} className={styles.files}>
        <li className={styles.file}>
          <h6 className={styles.file__name}>
            <Icon>{FILE_TYPE_ICONS["pdf"] ?? "unknown"}</Icon>
            book.pdf
          </h6>
          <p>8h ago</p>
          <span className={styles.file__actions}>
            <Avatar
              src={"https://bigtopa-bucket.s3.amazonaws.com/blending/users/65ac7e596192856279e252a4/avatar"}
              size={20}
            />
            <Link href="" className="mr-5">
              <IconButton icon={faCommentLines} size={25} iconSize={20} />
            </Link>
            <IconButton icon={faEllipsisV} size={25} iconSize={20} />
          </span>
        </li>
        {/* {files.map(({ file }) => (
        <li key={file?.name!}>
          <Icon>{FILE_TYPE_ICONS[file?.type!] ?? "unknown"}</Icon>
          <div>
            <h4>{file?.name} </h4>
            <p>{file?.type!.toUpperCase()}</p>
          </div>
        </li>
      ))} */}
      </ul>
    </Fragment>
  );
};

export default Files;
