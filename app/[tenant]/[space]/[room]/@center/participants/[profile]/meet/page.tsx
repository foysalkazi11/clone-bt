import React from "react";
import styles from "./page.module.scss";

const page = () => {
  return (
    <main className={styles.meetup}>
      <video
        src={`${process.env.NEXT_PUBLIC_IMAGE_DOMAIN}/upload/files/m00lh5la55c7bfb0/856787-hd_1920_1080_30fps.mp4`}
      />
    </main>
  );
};

export default page;
