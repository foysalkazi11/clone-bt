const getCenterWidth = (
  left: boolean,
  right: boolean,
  isMobile: boolean,
  isTablet?: boolean,
) => {
  if (isMobile) return { width: "100%" };

  if (!left && !right && isTablet) {
    return { width: "100%" };
  }
  if (left && !right && isTablet) {
    return { width: "75%" };
  }
  if (!left && right && isTablet) {
    return { width: "67%" };
  }
  if (left && right) {
    return { width: "50%" };
  } else if (left && !right) {
    return { width: "83%" };
  } else if (!left && right) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};

export default getCenterWidth;
export const getCenterWidthForMeetup = (
  left: boolean,
  right: boolean,
  isMobile: boolean,
  isTablet?: boolean,
) => {
  if (isMobile) return { width: "100%" };
  // if (!left && !right) return { width: "100%" };
  if (!left && !right && isTablet) {
    // return { width: "calc(100% - 10rem)" };
    return { width: "calc(100% - 6rem)" };
  }
  if (left && !right && isTablet) {
    // return { width: "calc(75% - 10rem)" };
    return { width: "calc(82% - 10rem)" };
  }
  if (!left && right && isTablet) {
    // return { width: "calc(67% - 10rem)" };
    return { width: "calc(74% - 10rem)" };
  }
  if (left && right) {
    return { width: "calc(58% - 10rem)" };
  } else if (left && !right) {
    // return { width: "calc(83% - 10rem)" };
    return { width: "calc(87% - 10rem)" };
  } else if (!left && right) {
    return { width: "calc(67% - 10rem)" };
  } else {
    return { width: "100%" };
  }
};
