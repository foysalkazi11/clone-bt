import styles from "./Suggestion.module.scss";

type SuggestionProps = React.ComponentPropsWithoutRef<"ul"> & {
  suggestions: any[];
  onSuggestionClick: (value: any) => void;
  children: (value: any) => React.ReactNode;
};

const Suggestion = ({
  suggestions = [],
  onSuggestionClick = () => {},
  children,
  ...rest
}: SuggestionProps) => {
  if (!suggestions.length) return null;
  return (
    <ul className={styles.dropdownContainer} {...rest}>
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
