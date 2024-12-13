import React, { useState } from "react";
import styles from "./TabFilterOption.module.scss";
type TabFilterOptionProps<T> = {
  options?: T[];
  handleClickTab?: (value: T) => void;
  isActiveTab?: (value: T) => boolean; // Use a generic type T for isActiveTab
};

const TabFilterOption = <T extends string>({
  options = [],
  handleClickTab = () => {},
  isActiveTab = () => false,
}: TabFilterOptionProps<T>) => {
  return (
    <div className={styles.tabContainer}>
      {options.map((option, index) => {
        const isActive = isActiveTab(option);
        return (
          <div
            className={`${styles.tabContainer__tab} ${isActive ? styles["tabContainer__tab--active"] : ""}`}
            key={index}
            onClick={() => handleClickTab(option)}
          >
            {option}
          </div>
        );
      })}
    </div>
  );
};

export default TabFilterOption;
