"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
const layouts = [
  {
    title: "Active Speaker",
    img: "/layout/ActiveSpeaker.svg",
  },
  {
    title: "Presenter Focus",
    img: "/layout/PresenterFocus.svg",
  },
  {
    title: "Participant Gallery",
    img: "/layout/Gallery.svg",
  },
  {
    title: "Participant Gallery",
    img: "/layout/PinnedFocus.svg",
  },
  {
    title: "Library View",
    img: "/layout/LibraryView.svg",
  },

  {
    title: "Picture'n Picture",
    img: "/layout/PNP.svg",
  },
  {
    title: "Split Screen",
    img: "/layout/Split.svg",
  },
  {
    title: "Presenter Group",
    img: "/layout/Presenter.svg",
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
