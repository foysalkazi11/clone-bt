import React, { useEffect, useRef, useState } from "react";

import styles from "./AccordionGeneral.module.scss";

type CustomAccordionProps = {
  title?: React.ReactNode | string;
  style?: React.CSSProperties;
  customHeader?: (
    arg: boolean,
    setExpanded: (arg: boolean) => void,
  ) => React.ReactNode;
  expandByDefault?: boolean;
  children: React.ReactNode;
};

const AccordionGeneral: React.FC<CustomAccordionProps> = ({
  title,
  children,
  style = {},
  customHeader,
  expandByDefault = false,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(
    expanded ? undefined : 0,
  );

  useEffect(() => {
    if (expandByDefault) {
      setExpanded(expandByDefault);
    }
  }, [expandByDefault]);

  // useEffect(() => {
  //   if (contentRef.current) {
  //     contentRef.current.style.maxHeight = expanded
  //       ? `${contentRef.current.scrollHeight}px`
  //       : "0px";
  //   }
  // }, [expanded, contentRef]);

  useEffect(() => {
    if (!height || !expanded || !contentRef.current) return undefined;
    // @ts-ignore
    const resizeObserver = new ResizeObserver((el) => {
      setHeight(el[0].contentRect.height);
    });
    resizeObserver.observe(contentRef.current);
    return () => {
      resizeObserver.disconnect();
    };
  }, [height, expanded]);

  useEffect(() => {
    if (expanded) setHeight(contentRef.current?.getBoundingClientRect().height);
    else setHeight(0);
  }, [expanded]);

  return (
    <div className={styles.accordion} style={style}>
      <div>
        {customHeader ? (
          customHeader(expanded, (arg: boolean) => setExpanded(!arg))
        ) : (
          <div className={`${styles.accordionSummaryForRightIcon}`}>
            <div
              className={`${styles.iconRight} ${expanded ? styles.active : ""}`}
              onClick={() => {
                setExpanded(!expanded);
              }}
            >
              <h5 className={styles.title}>{title}</h5>

              <AccordionArrow isExpanded={expanded} />
            </div>
          </div>
        )}
      </div>

      <div className={styles.contentParent} style={{ height }}>
        <div ref={contentRef as React.RefObject<HTMLDivElement>}>
          <div className={styles.accordianDetails}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default AccordionGeneral;

export const AccordionArrow = ({ isExpanded }: { isExpanded: boolean }) => {
  return (
    <div className="rounded-full p-1 bg-[var(--background-dark)]">
      <svg
        className={`w-5 h-5 text-primary transition-transform ${isExpanded ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  );
};
