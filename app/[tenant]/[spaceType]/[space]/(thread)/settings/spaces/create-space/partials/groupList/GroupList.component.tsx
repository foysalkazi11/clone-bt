import React, { useState } from "react";
import { TSelectedCollection } from "../../page";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  CollectionHeader,
  SingleCollection,
} from "@atomic/molecules/Collections/Collections.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import { faTags, faTimes } from "@fortawesome/pro-light-svg-icons";
import styles from "../../page.module.scss";
import Group from "@atomic/organism/Group/Group.component";
import { GetAllGroupsForATenantQuery } from "@type/graphql";

type TCollection = GetAllGroupsForATenantQuery["getAllGroupsForATenant"];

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
  const [collections, setCollections] = useState<TCollection>([]);

  return (
    <>
      <Group
        onCollectionReady={(col) => setCollections(col)}
        selectedCollections={selectedCollections}
        setSelectedCollections={setSelectedCollections}
      />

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
              handleChecked={() => {}}
              checked={!!isCollectionExist}
            />
          );
        })}
      </AbsolutePanelPanel>
    </>
  );
};

export default CollectionList;
