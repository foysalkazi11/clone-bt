"use client";
import { TPanel } from "app/[tenant]/[spaceType]/[space]/(thread)/layout.reducer";
/** For navigation with panel change view it is basically useful for mobile relevant view */
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useSpaceDispatch } from "hooks/useSpace";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useCallback, useEffect, useRef } from "react";

interface AnchorProps {
  href: string;
  className?: string;
  children?: React.ReactNode;
  /** Panel to be activated after navigation */
  panel: keyof TPanel;
  /** Event handler on navigation */
  onClick?: () => void;
}
const Anchor: React.FC<AnchorProps> = (props) => {
  const { href, className, children, panel, onClick } = props;

  const isMobile = useMediaQuery("md");
  const pathname = usePathname();
  const isTriggered = useRef(false);

  const dispatch = useSpaceDispatch();
  const navigatePanel = useCallback(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        panel: {
          left: false,
          center: false,
          right: false,
          [panel]: true,
        },
      },
    });
  }, [dispatch, panel]);

  useEffect(() => {
    if (isTriggered.current && isMobile) {
      navigatePanel();
      isTriggered.current = false;
    }
  }, [isMobile, navigatePanel, pathname]);

  const onNavigate = () => {
    if (onClick) onClick();
    /** Skipping navigation handling on desktop */
    if (!isMobile) return;
    /** If we click on the same menu link which is already activated then we directly open the right panel */
    if (href && pathname === href) return navigatePanel();
    isTriggered.current = true;
  };
  return (
    <button className={className} onClick={onNavigate}>
      <Link href={href}>{children}</Link>
    </button>
  );
};

export default Anchor;
