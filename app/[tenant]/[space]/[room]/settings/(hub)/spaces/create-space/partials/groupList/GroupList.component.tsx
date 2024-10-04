import React, { useMemo, useState } from "react";
import { TSelectedCollection } from "../../page";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import useDebounce from "hooks/useDebounce";
import { useQuery } from "@apollo/client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  CollectionHeader,
  SingleCollection,
} from "@atomic/molecules/Collections/Collections.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import { faTags, faTimes } from "@fortawesome/pro-light-svg-icons";
import { GET_ALL_GROUPS_FOR_A_TENANT } from "@graphql/collection.graphql";
import styles from "../../page.module.scss";
import Suggestion from "@atomic/organism/Suggestion/Suggestion.component";

type CollectionGroupProps = {
  selectedCollections: TSelectedCollection[];
  setSelectedCollections: React.Dispatch<
    React.SetStateAction<TSelectedCollection[]>
  >;
  toggleCollectionPanel?: () => void;
  isOpenCollectionPanel?: boolean;
};
const CollectionList = ({
  selectedCollections = [],
  setSelectedCollections = () => {},
  toggleCollectionPanel = () => {},
  isOpenCollectionPanel = false,
}: CollectionGroupProps) => {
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

  // console.log({ collections: allCollectionsForTenant, filteredCollections });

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
  return (
    <>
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
            onSuggestionClick={(value) => handleChecked(true, value?.slug)}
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
              <SingleSelectCollection
                key={collection?._id}
                collection={collection}
                onDelete={(collection) =>
                  handleRemoveSelectedCollection(collection?.slug)
                }
              />
            ))}
          </div>
        </fieldset>
      </fieldset>

      <AbsolutePanelPanel
        open={isOpenCollectionPanel}
        onToggle={toggleCollectionPanel}
        onOpen={() => toggleCollectionPanel}
        direction="right"
        always={false}
        icon={faTags}
      >
        <CollectionHeader
          isOpenCollectionForm={true}
          onClosePanel={toggleCollectionPanel}
        />

        {collections?.map((collection) => {
          const isCollectionExist = selectedCollections.find(
            (item) => item?.slug === collection?.slug,
          );
          return (
            <SingleCollection
              {...collection}
              key={collection?._id}
              showMoreMenu={false}
              showCheckbox={true}
              handleChecked={handleChecked}
              checked={!!isCollectionExist}
            />
          );
        })}
      </AbsolutePanelPanel>
    </>
  );
};

type SingleSelectCollectionProps = {
  onDelete: (arg: TSelectedCollection) => void;
  collection: TSelectedCollection;
};

const SingleSelectCollection = ({
  collection,
  onDelete,
}: SingleSelectCollectionProps) => {
  return (
    <div className={styles.selectedCollection} key={collection._id}>
      <p className={styles.selectedCollection__name}>{collection?.groupName}</p>
      <div className={styles.selectedCollection__removeIcon}>
        <IconButton
          onClick={() => onDelete(collection)}
          icon={faTimes}
          size={18}
          variant="outline"
          iconSize={12}
          type="button"
        />
      </div>
    </div>
  );
};

export default CollectionList;
