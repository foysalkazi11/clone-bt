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
import Link from "./Link";
import useNavigation from "hooks/useNavigation";
import { usePanel } from "context/Panel.context";

interface AccordionProps extends TLink {
  /** To distinguish if it is a submenu */
  isSubmenu?: boolean;
  /** To control if there is a submenu */
  hasSubmenu?: boolean;
  /** Loader during dynamic fetching of submenu */
  loadingSubmenu?: boolean;
  /** Submenu count */
  count?: number;
  /** To distinguish if it is active */
  active?: boolean;
  onExpand?: () => void;
}
const Accordion = (props: AccordionProps) => {
  const {
    title,
    submenu,
    icon,
    isSubmenu = false,
    hasSubmenu = true,
    loadingSubmenu,
    count,
    link,
    onExpand,
  } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigation();
  const { openPanel } = usePanel();
  const onToggle = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSubmenu) return;
    if (!isExpanded && onExpand) onExpand();

    setIsExpanded((prev) => !prev);
  };

  console.log({ title, link });
  return (
    <Fragment>
      <Anchor
        panel="right"
        href={link}
        className={`${styles.link} ${isExpanded ? styles["link--active"] : ""} ${isSubmenu ? "pl-2" : ""}`}
        onClick={(e) => {
          openPanel("right");
          if ((e.target as HTMLElement).closest("button")) {
            e.preventDefault(); // Prevent navigation if clicking inside a button
            e.stopPropagation();
            return;
          }
          if (isSubmenu) return;
          navigate.push(link);
        }}
      >
        <Icon
          className={styles.link__icon}
          icon={icon}
          size={isSubmenu ? 16 : 20}
        />
        <h4>{title}</h4>
        {!isSubmenu && (hasSubmenu || (submenu && submenu.length > 0)) && (
          <button
            className={`rounded-full p-1 ${styles.link__submenu}`}
            onClick={onToggle}
          >
            <svg
              className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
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
      {isExpanded && hasSubmenu && (
        <ul>
          {loadingSubmenu
            ? [...Array(count)].map((_, index) => <Link.Skeleton key={index} />)
            : submenu?.map((menu) => (
                <li key={menu.link}>
                  <Accordion
                    {...menu}
                    isSubmenu
                    link={navigate.toSpace({
                      keepContext: true,
                      page: menu.link,
                    })}
                  />
                </li>
              ))}
        </ul>
      )}
    </Fragment>
  );
};

export default Accordion;
