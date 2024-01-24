"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useQuery } from "@apollo/client";
import { GET_FILES } from "@graphql/files.graphql";
import { useSpace } from "hooks/useSpace";
import { ImageWithHash } from "@type/graphql";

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
          {[...new Array(15)].map((file, index) => (
            <File key={index} />
          ))}
          {data?.listUserImages.images.map((image) => (
            <File key={image.hash} {...image} />
          ))}
        </section>
      </div>
    </SpaceWrapper>
  );
};

const File = (props: ImageWithHash) => {
  return (
    <figure className={styles.file}>
      <img src={props.url ?? "/background/background.jpg"} alt="" />
      <figcaption>
        <h4>Recipe.jpg</h4>
        <span>
          <Avatar src="" size="1.6rem" className="mr-10" />
          45m ago
        </span>
      </figcaption>
    </figure>
  );
};

export default Files;
