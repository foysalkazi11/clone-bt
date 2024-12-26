"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
const layouts = [
  {
    title: "Active Speaker",
    img: "/assets/images/layout/ActiveSpeaker.svg",
  },
  {
    title: "Presenter Focus",
    img: "/assets/images/layout/PresenterFocus.svg",
  },
  {
    title: "Participant Gallery",
    img: "/assets/images/layout/Gallery.svg",
  },
  {
    title: "Participant Gallery",
    img: "/assets/images/layout/PinnedFocus.svg",
  },
  {
    title: "Library View",
    img: "/assets/images/layout/LibraryView.svg",
  },

  {
    title: "Picture'n Picture",
    img: "/assets/images/layout/PNP.svg",
  },
  {
    title: "Split Screen",
    img: "/assets/images/layout/Split.svg",
  },
  {
    title: "Presenter Group",
    img: "/assets/images/layout/Presenter.svg",
  },
];

const MeetupLayout = () => {
  return (
    <React.Fragment>
      <Actionbar title="Layout">
        <IconButton variant="outline" icon={faPlus} />
      </Actionbar>
      <div className={styles.layoutContainer}>
        {layouts.map((layout, i) => (
          <div key={i} className={styles.layoutContainer__layoutItem}>
            <img
              className={styles.layoutContainer__layoutImage}
              src={layout.img}
              alt={layout.title}
            />
            <p className={styles.layoutContainer__layoutText}>{layout.title}</p>
          </div>
        ))}
      </div>
    </React.Fragment>
  );
};

export default MeetupLayout;
