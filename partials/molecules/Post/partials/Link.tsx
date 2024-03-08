import React from "react";
import styles from "../Post.module.scss";

const Link = (props: Message["link"]) => {
  const { title, platform, image, link, description } = props!;
  return (
    <aside className={styles.link}>
      <h3 className={styles.link__platform}>
        {platform?.favicon && <img src={platform?.favicon} alt="platform" />}
        Platform
      </h3>
      <a href={link!} className={styles.link__title}>
        {title}
      </a>
      <p className={styles.link__description}>{description}</p>
      {image && <img src={image} alt="image" className={styles.link__preview} />}
    </aside>
  );
};

export default Link;
