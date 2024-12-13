const getCenterWidth = (left: boolean, right: boolean, isMobile: boolean) => {
  if (isMobile) return { width: "100%" };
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
