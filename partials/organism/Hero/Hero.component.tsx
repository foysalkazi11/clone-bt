import React from "react";

import styles from "./Hero.module.scss";
import { useTenant } from "context/Tenant.context";
const Hero = () => {
  const { name, banner } = useTenant();

  return (
    <div className={styles.hero} style={{ backgroundImage: `url(${banner})` }}>
      {/* <div className={styles.hero__box}>
        <h2>{name} Spaces</h2>
        <p>Where you learn to blend life into your lifestyle</p>
      </div> */}
    </div>
  );
};

export default Hero;
