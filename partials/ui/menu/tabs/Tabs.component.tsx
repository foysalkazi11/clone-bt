import React, { useState, ReactNode, useEffect } from "react";
import styles from "./Tabs.module.scss";
import { IconDefinition } from "@fortawesome/pro-solid-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface TabProps {
  label: string;
  isActive: boolean;
  isDisabled?: boolean;
  onClick: () => void;
  icon?: IconDefinition;
  activeIcon?: IconDefinition;
}

const Tab: React.FC<TabProps> = ({
  label,
  isActive,
  isDisabled = false,
  onClick,
  icon,
  activeIcon,
}) => (
  <button
    className={`${styles.tabs__tab} ${isActive && "bg-gray-200 text-primary"} ${isDisabled ? styles["tabs__tab--disabled"] : ""} flex-1 mb-2 `}
    onClick={onClick}
    role="tab"
    aria-selected={isActive}
    aria-disabled={isDisabled}
    tabIndex={isActive ? 0 : -1}
    disabled={isDisabled}
  >
    {icon && (
      <Icon className={"mr-1"} icon={isActive ? activeIcon || icon : icon} />
    )}
    {label}
  </button>
);

interface TabData {
  label: string;
  content: ReactNode;
  disabled?: boolean;
  icon?: IconDefinition;
  activeIcon?: IconDefinition;
}

interface TabsProps {
  tabs: TabData[];
  className?: string;
  layout?: ReactNode;
  ariaLabel?: string;
  centered?: boolean;
  initialTab?: number;
  setCurrentActiveTab?: (value: string) => void;
}

const Tabs: React.FC<TabsProps> = (props) => {
  const {
    tabs,
    layout,
    ariaLabel,
    centered = false,
    initialTab,
    className,
    setCurrentActiveTab = () => {},
  } = props;
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (initialTab === undefined) return;
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleTabClick = (index: number) => {
    if (!tabs[index].disabled) {
      setActiveTab(index);
      setCurrentActiveTab(tabs[index].label);
    }
  };

  return (
    <div className={styles.tabs__container}>
      <div
        className={`${styles.tabs} ${centered ? styles["tabs--centered"] : ""} flex justify-between`}
        role="tablist"
        aria-label={ariaLabel}
      >
        {tabs.map((tab, index) => (
          <Tab
            key={index}
            icon={tab.icon}
            activeIcon={tab.activeIcon}
            label={tab.label}
            isActive={activeTab === index}
            isDisabled={tab.disabled}
            onClick={() => handleTabClick(index)}
          />
        ))}
      </div>
      <section className={className}>
        {layout}
        {tabs[activeTab].content}
      </section>
    </div>
  );
};

export default Tabs;
