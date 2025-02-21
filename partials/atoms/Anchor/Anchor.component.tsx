"use client";
/** For navigation with panel change view it is basically useful for mobile relevant view */
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { TPanel, useSpaceDispatch } from "context/Space.context";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useCallback, useEffect, useRef } from "react";
import { usePanel } from "context/Panel.context";

interface AnchorProps {
  href: string;
  className?: string;
  children?: React.ReactNode;
  /** Panel to be activated after navigation */
  panel: keyof TPanel;
  /** Event handler on navigation */
  onClick?: (e: any) => void;
}
const Anchor: React.FC<AnchorProps> = (props) => {
  const { href, className, children, onClick } = props;
  const { navigate } = usePanel();
  const onClickHandler = (e: any) => {
    if (onClick) onClick(e);
    navigate("right", href);
  };
  return (
    <button className={className} onClick={onClickHandler}>
      <Link href={href}>{children}</Link>
    </button>
  );
};

export default Anchor;
