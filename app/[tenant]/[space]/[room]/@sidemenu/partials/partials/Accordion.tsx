"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import React, { Fragment, useState } from "react";

import styles from "../Sidemenu.module.scss";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import { faComments } from "@fortawesome/pro-regular-svg-icons";
import {
  faAt,
  faComma,
  faLayerGroup,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next-nprogress-bar";

interface AccordionProps extends TLink {
  isSubmenu?: boolean;
}
const Accordion = (props: AccordionProps) => {
  const { title, submenu, icon, isSubmenu = false, link } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const onToggle = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    e.preventDefault();
    if (isSubmenu) return;

    setIsExpanded((prev) => !prev);
  };
  return (
    <Fragment>
      <Anchor
        panel="right"
        href={isSubmenu ? link : ""}
        className={`${styles.link} ${isExpanded ? styles["link--active"] : ""} ${isSubmenu ? "pl-8" : ""}`}
        onClick={() => {
          if (isSubmenu) return;
          router.push(link);
        }}
      >
        <Icon className={styles.link__icon} icon={icon} size={20} />
        <h4>{title}</h4>
        {!isSubmenu && (
          <button
            className={`rounded-full p-2 ${styles.link__submenu}`}
            onClick={onToggle}
          >
            <svg
              className={`w-7 h-7 transition-transform ${isExpanded ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        )}
        {/* {children && isExpanded && <div className="bg-white">{children}</div>} */}
      </Anchor>
      {isExpanded && submenu && submenu.length && (
        <ul>
          {submenu?.map((menu) => (
            <li key={menu.link}>
              <Accordion isSubmenu {...menu} />
            </li>
          ))}
        </ul>
      )}
    </Fragment>
  );
};

interface ChildAccordionProps {
  title: string;
  icon: TFontawesomeIcon;
}
const ChildAccordion = (props: ChildAccordionProps) => {
  const { title, icon } = props;
  const [active, setActive] = useState(false);
  return (
    <Anchor
      panel="right"
      href={"#"}
      className={`${styles.link} ${active ? styles["link--active"] : ""} pl-8`}
    >
      <Icon className={styles.link__icon} icon={icon} size={20} />
      <h4>{title}</h4>
    </Anchor>
  );
};

export default Accordion;
