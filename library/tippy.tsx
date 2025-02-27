import React, { JSXElementConstructor, ReactElement } from "react";
import TippyComponent, { TippyProps } from "@tippyjs/react/headless";
import Tippy from "@tippyjs/react";

const TippyTooltip = (props: TippyProps) => {
  const { content, placement = "top", arrow = true, ...rest } = props;

  return (
    <TippyComponent
      onShow={(tooltipInstance) => {
        if (String(tooltipInstance.props.content).length === 0) {
          return false;
        }
      }}
      disabled={!content}
      delay={500}
      placement={placement}
      // role="popover"
      // Set a higher z-index for the tooltip
      popperOptions={{
        modifiers: [
          {
            name: "zIndex",
            options: {
              zIndex: 1000, // Adjust this value as needed
            },
          },
        ],
      }}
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
          {content || null}
          {arrow && <div id="arrow" data-popper-arrow />}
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
  trigger,
  ...props
}: TippyPopover) => {
  const [ariaExpanded, setAriaExpanded] = React.useState(false);
  return (
    <Tippy
      onShow={(tooltipInstance) => {
        if (String(tooltipInstance.props.content).length === 0) {
          return false;
        }
      }}
      trigger={trigger || "click"}
      interactive={true}
      placement={placement}
      animation="fade"
      arrow={true}
      //theme="light-border"
      // Need to ensure it can be tabbed to directly after with no clipping issues
      appendTo="parent"
      onMount={() => setAriaExpanded(true)}
      onHide={() => setAriaExpanded(false)}
      content={content || null}
      disabled={!content}
      {...props}
    >
      {/* Do not remove div , then children doesn't show as popover, many place's implemented for that */}
      <div aria-haspopup={true} aria-expanded={ariaExpanded}>
        {children}
      </div>
    </Tippy>
  );
};

export default TippyTooltip;
