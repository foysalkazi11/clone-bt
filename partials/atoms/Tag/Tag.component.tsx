import { faTimes } from "@fortawesome/pro-light-svg-icons";
import IconButton from "../IconButton/IconButton.component";
import styles from "./Tag.module.scss";

type TagProps = {
  onDelete?: (arg: any) => void;
  item?: any;
  tagName: string | React.ReactNode;
  showRemoveIcon?: boolean;
};

const Tag = ({
  item = {},
  onDelete = () => {},
  tagName = "Tag",
  showRemoveIcon = true,
}: TagProps) => {
  return (
    <div className={styles.tag} key={item._id}>
      <p className={styles.tag__name}>{tagName}</p>
      {showRemoveIcon && (
        <div className={styles.tag__removeIcon}>
          <IconButton
            onClick={() => onDelete(item)}
            icon={faTimes}
            size={16}
            variant="primary"
            iconSize={12}
            type="button"
          />
        </div>
      )}
    </div>
  );
};

export default Tag;
