import React, { useState, ReactNode } from "react";
import styles from "./Tabs.module.scss";

interface TabProps {
  label: string;
  isActive: boolean;
  isDisabled?: boolean;
  onClick: () => void;
}

const Tab: React.FC<TabProps> = ({
  label,
  isActive,
  isDisabled = false,
  onClick,
}) => (
  <button
    className={`${styles.tabs__tab} ${isActive ? styles["tabs__tab--active"] : ""} ${isDisabled ? styles["tabs__tab--disabled"] : ""}`}
    onClick={onClick}
    role="tab"
    aria-selected={isActive}
    aria-disabled={isDisabled}
    tabIndex={isActive ? 0 : -1}
    disabled={isDisabled}
  >
    {label}
  </button>
);

interface TabData {
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

interface TabsProps {
  tabs: TabData[];
  layout?: ReactNode;
  ariaLabel?: string;
  centered?: boolean;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  layout,
  ariaLabel,
  centered = false,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index: number) => {
    if (!tabs[index].disabled) {
      setActiveTab(index);
    }
  };

  return (
    <div className={styles.tabs__container}>
      <div
        className={`${styles.tabs} ${centered ? styles["tabs--centered"] : ""}`}
        role="tablist"
        aria-label={ariaLabel}
      >
        {tabs.map((tab, index) => (
          <Tab
            key={index}
            label={tab.label}
            isActive={activeTab === index}
            isDisabled={tab.disabled}
            onClick={() => handleTabClick(index)}
          />
        ))}
      </div>
      <section>
        {layout}
        {tabs[activeTab].content}
      </section>
    </div>
  );
};

export default Tabs;
