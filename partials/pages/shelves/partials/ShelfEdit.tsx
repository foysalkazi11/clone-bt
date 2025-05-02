import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ShelfForm from "@atomic/pages/archive/partials/editForm/ShelfForm";
import { GET_ARCHIVE } from "@graphql/shelf.graphql";
import { ArchiveTypeEnum, SpaceAccessEnum } from "@type/graphql";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faFolders } from "@fortawesome/pro-solid-svg-icons";

import React, { Fragment } from "react";

interface ShelfEditProps {
  spaceId: string;
  shelfId: string;
  onClose: () => void;
}
const ShelfEdit = (props: ShelfEditProps) => {
  const { spaceId, shelfId, onClose } = props;
  const {
    data: shelfdata,
    loading,
    error,
  } = useQuery(GET_ARCHIVE, {
    variables: { archiveId: shelfId },
  });

  const shelf = shelfdata?.getASpaceArchiveById.archiveInfo || null;

  if (loading || !shelf) return <div>Loading...</div>;
  return (
    <Fragment>
      <Actionbar
        title={"Edit Shelf"}
        onCustomBack={onClose}
        titlePrefix={
          <Icon
            className="mr-2"
            icon={
              shelf?.archiveType === ArchiveTypeEnum.NoFlow
                ? faFolders
                : shelfdata?.getASpaceArchiveById.isSourceVersion
                  ? faSourceShelf
                  : faSharedShelf
            }
            color="primary"
            size={28}
          />
        }
      />
      <ShelfForm
        isEdit
        spaceId={spaceId}
        data={shelfdata?.getASpaceArchiveById.archiveInfo!}
        shelf={{
          id: shelfId,
          name: shelf?.archiveName ?? "",
          description: shelf?.description ?? "",
          isPrivate: false,
          users: [],
          groupIds: shelfdata?.getASpaceArchiveById.groupIds || [],
          access:
            shelfdata?.getASpaceArchiveById.settings.archiveAccess ||
            SpaceAccessEnum.Public,
        }}
        isSource={shelfdata?.getASpaceArchiveById.isSourceVersion || true}
        onSuccess={onClose}
      />
    </Fragment>
  );
};

export default ShelfEdit;
