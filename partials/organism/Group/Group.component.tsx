import { useQuery } from "@apollo/client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { GET_ALL_GROUPS_FOR_A_TENANT } from "@graphql/collection.graphql";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import useDebounce from "hooks/useDebounce";
import React, { useMemo, useState } from "react";
import styles from "./Group.module.scss";
import { GetAllGroupsForATenantQuery } from "@type/graphql";
import Suggestion from "../Suggestion/Suggestion.component";
import Tag from "@atomic/atoms/Tag/Tag.component";

export type TSelectedCollection =
  GetAllGroupsForATenantQuery["getAllGroupsForATenant"][number];
export type TCollection = GetAllGroupsForATenantQuery["getAllGroupsForATenant"];

type GroupProps = {
  selectedCollections: TSelectedCollection[];
  setSelectedCollections: React.Dispatch<
    React.SetStateAction<TSelectedCollection[]>
  >;
  onCollectionReady?: (collection: TCollection) => void;
};

const Group = ({
  selectedCollections,
  setSelectedCollections,
  onCollectionReady = () => {},
}: GroupProps) => {
  const [showSuggestionBox, setShowSuggestionBox] = React.useState(false);
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );
  const [groupSearch, setGroupSearch] = useState("");
  const debounceValue = useDebounce(groupSearch, 300);
  //  const { data: allCollectionsForSpace,refetch } = useQuery(
  //    GET_ALL_GROUPS_FOR_A_SPACE,
  //    { skip: spaceId ? false : true },
  //  );
  const {
    data: allCollectionsForTenant,
    loading: allCollectionsForTenantLoading,
  } = useQuery(GET_ALL_GROUPS_FOR_A_TENANT);

  // const [getUsersList, { data, loading }] = useLazyQuery(
  //   GET_USERS_FOR_SPACE_INVITE_LIST,
  // );

  // // use list suggestion
  // const suggestions = React.useMemo(
  //   () => data?.getUsersForSpaceInviteList || [],
  //   [data?.getUsersForSpaceInviteList],
  // );

  const collections = useMemo(() => {
    // if (spaceId) {
    //   return allCollectionsForSpace?.getAllGroupsForASpace;
    // }

    return allCollectionsForTenant?.getAllGroupsForATenant || [];
  }, [allCollectionsForTenant?.getAllGroupsForATenant]);

  const filteredCollections = useMemo(() => {
    if (debounceValue)
      return collections.filter((group) =>
        group.groupName?.toLowerCase().includes(debounceValue.toLowerCase()),
      );
    return collections;
  }, [debounceValue, collections]);

  // user list
  const list = React.useCallback((group: TSelectedCollection) => {
    return (
      <div className={styles.userInfo}>
        <p className={styles.userInfo__name}>{group.groupName}</p>
      </div>
    );
  }, []);

  const handleAddSelectedCollection = (collection: TSelectedCollection) => {
    setSelectedCollections((prev) => [...prev, collection]);
  };
  const handleRemoveSelectedCollection = (slug: string) => {
    setSelectedCollections((prev) =>
      prev.filter((collection) => collection.slug !== slug),
    );
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };

  const handleFindCollection = (slug: string) =>
    collections?.find((collection) => collection?.slug === slug);

  const handleFindSelectedCollection = (slug: string) =>
    selectedCollections?.find((collection) => collection?.slug === slug);

  const handleChecked = (
    isChecked: boolean,
    slug: string,
    liveFilters?: boolean,
    dynamicFilters?: {
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    },
  ) => {
    if (isChecked) {
      const findCollection = handleFindCollection(slug);
      if (findCollection) {
        handleAddSelectedCollection(findCollection);
      }
    } else {
      handleRemoveSelectedCollection(slug);
    }

    setShowSuggestionBox(false);
  };

  React.useEffect(() => {
    onCollectionReady(collections);
  }, [collections]);
  return (
    <div>
      <fieldset className={styles.group}>
        <div
          className={styles.suggestionInputContainer__userSearch}
          ref={hideOnClickOutsideRef}
        >
          <Textfield
            onFocus={handleInputFocus}
            // onBlur={handleInputBlur}
            value={groupSearch}
            onChange={(e) => setGroupSearch(e.target.value)}
            label="Search Group"
          />

          <Suggestion
            suggestions={filteredCollections}
            onSuggestionClick={(value) => {
              const isExist = handleFindSelectedCollection(value?.slug);
              isExist
                ? setShowSuggestionBox(false)
                : handleChecked(true, value?.slug);
            }}
            loading={allCollectionsForTenantLoading}
            isShowSuggestions={showSuggestionBox}
          >
            {/* @ts-ignore */}
            {(value) => list(value)}
          </Suggestion>
        </div>
        {/* <label className={styles.group__field}>
          <Icon icon={faSearch} className={styles.group__search} size={20} />
          <input
            type="text"
            placeholder="Search"
            className={styles.group__input}
          />
          <button className={styles.group__addBtn}>
            <Icon icon={faPlus} size={16} />
            Add
          </button>
        </label> */}
        <fieldset className={styles.group__list}>
          <legend>Groups</legend>
          <div className={styles.group__selectedCollectionContainer}>
            {selectedCollections?.map((collection) => (
              <Tag
                key={collection?._id}
                item={collection}
                onDelete={(collection) =>
                  handleRemoveSelectedCollection(collection?.slug)
                }
                tagName={collection?.groupName}
              />
            ))}
          </div>
        </fieldset>
      </fieldset>
    </div>
  );
};

export default Group;
