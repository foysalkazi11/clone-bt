import React, { Fragment, useEffect, useRef, useState } from "react";

import styles from "./Clamp.module.scss";

interface ClampProps {
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  noOfLines?: number;
  showReadMoreButton?: boolean;
  children: React.ReactNode;
}

const Clamp: React.FC<ClampProps> = (props) => {
  const { children, as = "p", noOfLines = 3, showReadMoreButton = true } = props;

  const [clamped, setClamped] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const onExpandToggle = () => setClamped(!clamped);

  const Component = as;
  return (
    <Fragment>
      <Component ref={containerRef} style={{ WebkitLineClamp: noOfLines }} className={clamped ? styles.content : ""}>
        {children}
      </Component>
      {showReadMoreButton && (
        <button className={styles.content__readmore} onClick={onExpandToggle}>
          Read {clamped ? "more" : "less"}
        </button>
      )}
    </Fragment>
  );
};

export default Clamp;
