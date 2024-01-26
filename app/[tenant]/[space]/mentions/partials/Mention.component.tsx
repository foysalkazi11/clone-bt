import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Mention.module.scss";
import Status from "@atomic/atoms/Status/Status.component";

const Mention = () => {
  return (
    <article className={styles.message}>
      <Avatar
        size="4.5rem"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLe5PABjXc17cjIMOibECLM7ppDwMmiDg6Dw&usqp=CAU"
      />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <h3>
            <Status online={Math.random() > 0.5} /> Gabriel Da Costa
          </h3>
          <span>4 hours ago</span>
        </header>
        <p className={styles.message__text}>
          This is a browser extension which provides a ton of useful tools <strong>@React</strong> developers can use to
          inspect and debug their applications. Head over to your browser web store and download the extension.
        </p>
      </div>
    </article>
  );
};

export default Mention;
