import React, { JSXElementConstructor, ReactElement } from "react";
import TippyComponent, { TippyProps } from "@tippyjs/react/headless";
import Tippy from "@tippyjs/react";

const TippyTooltip = (props: TippyProps) => {
  const { content, placement = "top", ...rest } = props;
  return (
    <TippyComponent
      delay={500}
      placement={placement}
      {...rest}
      render={(attrs) => (
        <div
          id="tooltip"
          className="tooltip_design_system"
          role="tooltip"
          tabIndex={-1}
          {...attrs}
          data-popper-placement={placement}
        >
          {content}
          <div id="arrow" data-popper-arrow />
        </div>
      )}
    />
  );
};

type TippyPopover = TippyProps & {
  children: ReactElement<any, string | JSXElementConstructor<any>> | undefined;
};

export const TippyPopover = ({
  content,
  children,
  placement = "auto",
  ...props
}: TippyPopover) => {
  const [ariaExpanded, setAriaExpanded] = React.useState(false);
  return (
    <Tippy
      trigger="click"
      interactive={true}
      placement={placement}
      animation="fade"
      arrow={true}
      hideOnClick={true}
      //theme="light-border"
      // Need to ensure it can be tabbed to directly after with no clipping issues
      appendTo="parent"
      onMount={() => setAriaExpanded(true)}
      onHide={() => setAriaExpanded(false)}
      content={content}
      {...props}
      // render={(attrs) => (
      //   <div
      //     id="tooltip"
      //     role="tooltip"
      //     tabIndex={-1}
      //     {...attrs}
      //     data-popper-placement={placement}
      //   >
      //     {content}
      //     <div id="arrow" data-popper-arrow />
      //   </div>
      // )}
    >
      <div aria-haspopup={true} aria-expanded={ariaExpanded}>
        {children}
      </div>
    </Tippy>
  );
};

export default TippyTooltip;
