import React, { useEffect, useRef, useState } from "react";
import styles from "./Accordion.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";

type AccordionProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Title of the accordion */
  title?: string;
  /** Custom header if don't use default header  */
  customHeader?: (
    arg: boolean,
    setExpanded: (arg: boolean) => void,
  ) => React.ReactNode | string;
  /** Is accordion open by default  */
  expandByDefault?: boolean;
  /** Accordion content */
  children: React.ReactNode;
};

const Accordion: React.FC<AccordionProps> = ({
  title,
  children,
  style = {},
  customHeader,
  expandByDefault = false,
  ...rest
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

  useEffect(() => {
    if (!height || !expanded || !contentRef.current) return undefined;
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
    <div className={styles.accordion} {...rest}>
      {customHeader ? (
        customHeader(expanded, setExpanded)
      ) : (
        <div
          className={`${styles.iconRight} ${expanded ? styles.active : ""}`}
          onClick={() => {
            setExpanded(!expanded);
          }}
        >
          <p className={styles.title}>{title}</p>

          <FontAwesomeIcon icon={faChevronRight} className={styles.arrowIcon} />
        </div>
      )}

      <div className={styles.contentParent} style={{ height }}>
        <div ref={contentRef as React.RefObject<HTMLDivElement>}>
          <div className={styles.accordianDetails}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
