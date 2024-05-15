import React from "react";
// import TippyComponent, { TippyProps } from "@tippyjs/react";
import TippyComponent, { TippyProps } from "@tippyjs/react/headless"; // different import path!

const Tippy = (props: TippyProps) => {
  const { content, ...rest } = props;
  return (
    <TippyComponent
      delay={500}
      {...rest}
      render={(attrs) => (
        <div id="tooltip" role="tooltip" tabIndex={-1} {...attrs}>
          {content}
          <div id="arrow" data-popper-arrow />
        </div>
      )}
    />
  );
};

export default Tippy;
