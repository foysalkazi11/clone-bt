"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faCommentLines, faInfo, faSearch } from "@fortawesome/pro-light-svg-icons";
import React from "react";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useQuery } from "@apollo/client";
import { GET_FILES } from "@graphql/files.graphql";
import { useSpace } from "hooks/useSpace";
import { FilesQuery, ImageWithHash } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-solid-svg-icons";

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
  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Files">
          <IconButton icon={faSearch} />
        </Actionbar>
        <section className={styles.files}>
          {data?.listUserImages.images.map((file) => (
            <File key={file.image.hash} {...file} />
          ))}
        </section>
      </div>
    </SpaceWrapper>
  );
};

type TFile = FilesQuery["listUserImages"]["images"][number];
const File = (props: TFile) => {
  return (
    <figure className={styles.file}>
      <IconButton variant="white" icon={faInfo} className={styles.file__info} size={20} iconSize={14} />
      <img src={props.image.url ?? "/background/background.jpg"} alt="" />
      <figcaption>
        <span>
          <Avatar src="" size="1.6rem" className="mr-10" />
          45m ago
        </span>
        <span>
          <IconButton variant="white" className="mr-5" icon={faCommentLines} size={25} iconSize={16} />
          <Icon icon={faImage} size={16} color="#D93227" />
        </span>
      </figcaption>
    </figure>
  );
};

export default Files;
