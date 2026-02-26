import React, {
  forwardRef,
  JSXElementConstructor,
  ReactElement,
  ReactNode,
} from "react";
import TippyComponent, { TippyProps } from "@tippyjs/react/headless";
import Tippy from "@tippyjs/react";

const TippyPopoverChild = forwardRef<HTMLDivElement, { children?: ReactNode; "aria-expanded"?: boolean }>(
  ({ children, "aria-expanded": ariaExpanded }, ref) => (
    <div ref={ref} aria-haspopup aria-expanded={ariaExpanded}>
      {children}
    </div>
  ),
);
TippyPopoverChild.displayName = "TippyPopoverChild";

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
      appendTo="parent"
      onMount={() => setAriaExpanded(true)}
      onHide={() => setAriaExpanded(false)}
      content={content || null}
      disabled={!content}
      {...props}
    >
      <TippyPopoverChild aria-expanded={ariaExpanded}>{children}</TippyPopoverChild>
    </Tippy>
  );
};

export default TippyTooltip;
