import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTags } from "@fortawesome/pro-solid-svg-icons";
import React from "react";
import styles from "./Collections.module.scss";
import { faCirclePlus, faClose } from "@fortawesome/pro-light-svg-icons";

const Collections = () => {
  return (
    <div>
      <CollectionHeader />
    </div>
  );
};

type SingleCollectionProps = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const SingleCollection = () => {};

type FilterHeaderProps = {
  onClose?: () => void;
  onOpenCollectionForm?: () => void;
};
const CollectionHeader = ({ onClose }: FilterHeaderProps) => {
  return (
    <div className={styles.collectionHeaderContainer}>
      <div className={styles.collectionHeaderContainer__header}>
        <div className={styles.collectionHeaderContainer__header__leftSide}>
          <IconButton icon={faTags} variant="fade" size={36} iconSize={24} iconColor="#fe5d1f" />
          <p className={styles.collectionHeaderContainer__title}>Filters</p>
        </div>
        <IconButton icon={faCirclePlus} variant="fade" size={36} iconSize={30} iconColor="#707070" />
        <IconButton
          className={styles.collectionHeaderContainer__header__rightSide}
          icon={faClose}
          variant="fade"
          size={26}
          iconSize={16}
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default Collections;
