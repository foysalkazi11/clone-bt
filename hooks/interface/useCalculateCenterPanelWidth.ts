import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import React, { useMemo } from "react";
import { useMediaQuery } from "./useMediaQuery";
import getCenterWidth from "utils/ui/getCenterWidth";

export const useCalculateCenterPanelWidth = () => {
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();

  const centerPanelSwipe = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const centerPanelWidth = useMemo(
    () => getCenterWidth(left, right, isMd, isLg),
    [isLg, isMd, left, right],
  );

  return { centerPanelSwipe, centerPanelWidth };
};
