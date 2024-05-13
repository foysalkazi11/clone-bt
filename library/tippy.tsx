import React from "react";
import TippyComponent, { TippyProps } from "@tippyjs/react";

const Tippy = (props: TippyProps) => {
  return <TippyComponent delay={1000} {...props} />;
};

export default Tippy;
