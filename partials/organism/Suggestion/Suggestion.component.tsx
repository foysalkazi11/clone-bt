import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./Suggestion.module.scss";

type SuggestionProps = React.ComponentPropsWithoutRef<"ul"> & {
  suggestions: any[];
  onSuggestionClick: (value: any) => void;
  children: (value: any) => React.ReactNode;
  isShowSuggestions: boolean;
  loading?: boolean;
};

const Suggestion = ({
  suggestions = [],
  onSuggestionClick = () => {},
  children,
  loading = false,
  isShowSuggestions = false,
  ...rest
}: SuggestionProps) => {
  if (loading)
    return (
      <ul
        className={`${styles.dropdownContainer} ${isShowSuggestions && styles.dropdownContainer__show}`}
        {...rest}
      >
        <li
          className={styles.dropdownContainer__item}
          style={{ textAlign: "center" }}
        >
          <Spinner size={20} variant="gray" />
        </li>
      </ul>
    );

  if (!suggestions.length) return null;
  return (
    <ul
      className={`${styles.dropdownContainer} ${isShowSuggestions && styles.dropdownContainer__show}`}
      {...rest}
    >
      {suggestions.map((suggestion) => (
        <li
          className={styles.dropdownContainer__item}
          key={suggestion._id}
          onClick={() => onSuggestionClick(suggestion)} // Call onSuggestionClick with clicked suggestion email
        >
          {children(suggestion)}
        </li>
      ))}
    </ul>
  );
};

export default Suggestion;
