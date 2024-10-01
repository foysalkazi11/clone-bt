import React from "react";
import styles from "../Post.module.scss";
import { pl } from "date-fns/locale";

const Link = (props: Message["links"]) => {
  return <></>;
  // const { name, platform, image, link, description } = props!;
  // return (
  //   <aside className={styles.link}>
  //     <h3 className={styles.link__platform}>
  //       {platform?.favicon && <img src={platform?.favicon} alt="platform" />}
  //       {platform?.name}
  //     </h3>
  //     <a href={link!} className={styles.link__title}>
  //       {title}
  //     </a>
  //     <p className={styles.link__description}>{description}</p>
  //     {image && (
  //       <img src={image} alt="image" className={styles.link__preview} />
  //     )}
  //   </aside>
  // );
};

export default Link;
