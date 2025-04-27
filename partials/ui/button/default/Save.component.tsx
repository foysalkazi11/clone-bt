import React from "react";
import styles from "./Save.module.scss";
import Spinner from "../../../atoms/Spinner/Spinner.component";

type SaveButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  loading?: boolean;
  butText?: string;
};
const SaveButton = (props: SaveButtonProps) => {
  const { loading = false, butText = "Save", ...buttonProps } = props;
  return (
    <button className={styles.save} {...buttonProps}>
      {loading ? <Spinner size={25} /> : butText}
    </button>
  );
};

export default SaveButton;
