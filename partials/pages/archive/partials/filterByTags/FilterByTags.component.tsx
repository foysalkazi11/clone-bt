import { useQuery } from "@apollo/client";
import { GET_ALL_MEDIA_TAGS_FOR_A_ARCHIVE } from "@graphql/shelf.graphql";
import React from "react";
import styles from "./FilterByTags.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faMagnifyingGlass,
  faTags,
  faTimes,
} from "@fortawesome/pro-light-svg-icons";
import { NormalList } from "@atomic/molecules/SuggestionWithInput/ShowSuggestionWithInput.component";
import { TippyPopover } from "library/tippy";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useDebounce from "hooks/useDebounce";
import { useIsMounted } from "hooks/interface/useIsMounted";

type FilterByTagsProps = {
  archiveId: string;
  onSelectTag?: (value: string | string[]) => void;
  isActiveTag?: (value: string) => boolean;
  activeTagLength?: number;
};

const FilterByTags = ({
  archiveId,
  onSelectTag = () => {},
  isActiveTag = () => false,
  activeTagLength = 0,
}: FilterByTagsProps) => {
  const [input, setInput] = React.useState("");
  const inputDebounceValue = useDebounce(input, 300);
  const isMount = useIsMounted();
  //   const suggestionBoxRef = useHideOnClickOutside(closeSuggestionBox);

  const { data } = useQuery(GET_ALL_MEDIA_TAGS_FOR_A_ARCHIVE, {
    variables: { spaceArchiveId: archiveId },
  });
  //   const [showSuggestion, setShowSuggestion] = React.useState(false);
  //   const handleToggleShowSuggestion = () => setShowSuggestion(!showSuggestion);
  //   if (!data?.getAllMediaTagsForAArchive) return null;
  const tags = React.useMemo(
    () =>
      data?.getAllMediaTagsForAArchive.map((tag) => ({
        value: tag,
        label: `#${tag}`,
        isSelected: isActiveTag(tag),
      })) || [],
    [data?.getAllMediaTagsForAArchive, isActiveTag],
  );

  const optionsList = React.useMemo(() => {
    if (!isMount) return tags || [];

    return tags.filter((option) => {
      const searchField = option?.value;
      return searchField
        ?.toLowerCase()
        .includes(inputDebounceValue?.toLowerCase());
    });
  }, [inputDebounceValue, tags, isMount]);

  return (
    <TippyPopover
      placement="bottom"
      content={
        <div className={styles.tagsContainer}>
          <div className={styles.tagsContainer__contentContainer}>
            {tags?.length ? (
              <>
                <div className="w-full flex items-center justify-between">
                  <span className="text-lg">{tags?.length} results</span>
                  {activeTagLength ? (
                    <div
                      className={styles.tagsContainer__clearAllTags}
                      onClick={() => onSelectTag([])}
                    >
                      <span className="">Clear All</span>
                      <Icon icon={faTimes} size={16} />
                    </div>
                  ) : null}
                </div>

                <GeneralTextFieldComponent
                  inputWithIcon={true}
                  type="text"
                  name="searchList"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={"Search tags"}
                  icon={<FontAwesomeIcon icon={faMagnifyingGlass} size="sm" />}
                  // ref={ref}
                  // border={border}
                />

                <NormalList
                  optionsList={optionsList}
                  handleClickList={(value) => onSelectTag(value.value)}
                  inputValue={inputDebounceValue}
                />
              </>
            ) : (
              <span>No tags found !!!</span>
            )}
          </div>

          {/* <ShowSuggestionWithInputComponent
            list={tags}
            placeholder="Search tags"
            style={{ position: "relative" }}
            handleClickList={(value) => onSelectTag(value.value)}
          /> */}
        </div>
      }
    >
      <div className={styles.tag}>
        <Icon
          //   onClick={handleToggleShowSuggestion}
          icon={faTags}
          size={15}
          color={activeTagLength ? "primary" : "gray"}
        />
      </div>
    </TippyPopover>
  );
};

export default FilterByTags;
