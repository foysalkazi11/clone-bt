import React from "react";

import styles from "./Hero.module.scss";
import { useTenant } from "context/Tenant.context";
import { TenantImageType, getTenantImage } from "configs/images";
const Hero = () => {
  const { id } = useTenant();

  return (
    <div
      className={styles.hero}
      style={{
        backgroundImage: `url(${getTenantImage("banner", id)})`,
      }}
    ></div>
  );
};

export default Hero;
