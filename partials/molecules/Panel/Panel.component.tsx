import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import { faGrid2 } from "@fortawesome/pro-regular-svg-icons";
import { faGrid2 as faGrid2Solid } from "@fortawesome/pro-solid-svg-icons";
import React, { useEffect, useState } from "react";

import styles from "./Panel.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import useHover from "hooks/interface/useHover";
import { usePathname } from "next/navigation";
import { useMeetupContext } from "context/Meetup.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

interface PanelProps {
  open?: boolean;
  onOpen?: () => void;
  onToggle?: () => void;
  /** Direction from which the drawer should open */
  direction?: "left" | "right";
  /** To make the drawer button visible always */
  always?: boolean;
  /** Font-Awesome icon or image */
  icon?: any;
  iconSolid?: any;
  /** Floating panel */
  float?: boolean;
  /** Show panel button */
  showFloatButton?: boolean;
  width?: string;
  /** Custom classname */
  className?: string;
  children?: React.ReactNode;
}

const Panel: React.FC<PanelProps> = (props) => {
  const {
    children,
    open = false,
    onOpen,
    onToggle,
    always = true,
    direction = "left",
    icon = faGrid2,
    iconSolid = faGrid2Solid,
    float = false,
    showFloatButton = true,
    className,
    ...swiperHandlers
  } = props;
  const { scrollAreaRef } = useMeetupContext();
  const [hoverRef, hover] = useHover();
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const { isMeetupShowInCenterPanel } = useMeetupContext();

  const isMd = useMediaQuery("md");

  function mergeRefs<T = any>(...refs: (React.Ref<T> | undefined)[]) {
    return (value: T) => {
      refs.forEach((ref) => {
        if (typeof ref === "function") {
          ref(value);
        } else if (ref && typeof ref === "object") {
          (ref as React.MutableRefObject<T | null>).current = value;
        }
      });
    };
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport) {
        const keyboardOpen =
          window.innerHeight - window.visualViewport.height > 150;
        setIsKeyboardOpen(keyboardOpen);
      }
    };

    window.visualViewport?.addEventListener("resize", handleResize);
    return () =>
      window.visualViewport?.removeEventListener("resize", handleResize);
  }, []);

  return (
    <aside
      className={`${styles.tray} pt-0 md:pt-[60px] ${isMeetupShowInCenterPanel ? "-mt-[var(--header)]" : "-mt-0"} ${styles[direction!]} ${
        open ? styles.open : styles.close
      } ${hover && styles[`tray__${direction}`]} ${float && styles.float} ${className || ""} ${isKeyboardOpen ? styles["tray--keyboard-open"] : ""}`}
      {...swiperHandlers}
    >
      <div
        className={`${styles.image} ${isMeetupShowInCenterPanel && isMd ? "pt-[var(--header)]" : "pt-0"}`}
        onClick={onToggle}
      >
        {(!open && !always) || !showFloatButton ? null : (
          <div className={styles.button} onClick={onOpen}>
            {typeof icon === "string" ? (
              <img src={icon} alt="icon" />
            ) : (
              <Icon
                icon={hover ? icon : iconSolid ? iconSolid : icon}
                size={20}
              />
            )}
          </div>
        )}
      </div>
      <div
        id="scrollArea"
        className={styles.overlay}
        ref={mergeRefs(scrollAreaRef, hoverRef)}
      >
        {children}
      </div>
    </aside>
  );
};

export default Panel;
