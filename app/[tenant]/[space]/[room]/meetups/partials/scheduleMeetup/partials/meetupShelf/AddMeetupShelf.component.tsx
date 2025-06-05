import { useLazyQuery, useMutation } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { ShareShelf } from "@atomic/organism/Shelf/ShareShelf.organism";
import ShelfForm from "@atomic/organism/Shelf/ShelfForm.organism";
import { faSharedShelf } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faPen, faPencil, faTrash } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import {
  CREATE_SHELF_VERSION,
  DELETE_MEDIA,
  DELETE_SHELF,
  GET_ARCHIVE,
} from "@graphql/shelf.graphql";
import { BasicSpaceArchive } from "@type/graphql";
import { FlowDict, IconDict } from "data/shelf";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
type ShelfType = BasicSpaceArchive & { [key: string]: any };
type AddMeetupShelfProps = {
  meetupShelf?: ShelfType[];
  setMeetupShelf?: React.Dispatch<React.SetStateAction<ShelfType[]>>;
  editMeetupId?: string;
};
const AddMeetupShelf = ({
  setMeetupShelf = () => {},
  meetupShelf = [],
  editMeetupId = "",
}: AddMeetupShelfProps) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showSharedForm, setShowSharedForm] = useState(false);
  const [shelf, setShelf] = useState<string>("");
  // const [showForm, setShowForm] = useState(false);
  const params = useParams();
  const isRoom = params?.room !== "room";
  const [editShelf, setEditShelf] = useState<ShelfType>();
  const [createShelfVersion, { loading }] = useMutation(CREATE_SHELF_VERSION);
  // const [getArchive, { data }] = useLazyQuery(GET_ARCHIVE);
  const [deleteShelf] = useMutation(DELETE_SHELF);

  const handleEditShelf = (shelf: ShelfType) => {
    setEditShelf(shelf);
    setShowCreateForm(true);
  };

  const removeShelf = async (
    mediaVersionId: string,
    shelfVersionId: string,
  ) => {
    if (!mediaVersionId) return;
    try {
      await deleteShelf({
        variables: {
          input: {
            archiveId: mediaVersionId,
            spaceId: params?.space as string,
          },
        },
      });
      setMeetupShelf((pre) =>
        pre?.filter((preShelf) => preShelf?._id !== shelfVersionId),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const onShowForm = async (shelf: string, existingData?: ShelfType) => {
    if (!shelf) return;
    const findOne = meetupShelf?.find((preShelf) => preShelf?._id === shelf);
    if (findOne) return;

    // setShowForm(true);

    try {
      const { data } = await createShelfVersion({
        variables: {
          input: {
            spaceSlug: params?.space as string,
            roomSlug: isRoom ? (params?.room as string) : "",
            archiveId: shelf,
            meetId: editMeetupId || "",
          },
        },
      });

      // if (!data?.createNewShelfVersion._id) return;
      // const { data: resArchive } = await getArchive({
      //   variables: {
      //     archiveId: data?.createNewShelfVersion._id,
      //   },
      // });
      const shelfData = data?.createNewShelfVersion!;
      const { __typename, ...rest } = shelfData.archiveInfo; // Exclude __typename
      const arrangeData: ShelfType = {
        shelfId: shelfData?._id,
        archiveAccess: shelfData?.settings?.archiveAccess,
        source: existingData?.source,
        sourceFrom: existingData?.sourceFrom,
        alreadyExists: existingData?.alreadyExists,
        archiveSettingInfo: existingData?.archiveSettingInfo,
        ...rest,
      };
      setMeetupShelf((pre) => {
        return [...pre, arrangeData];
      });

      setShowSharedForm(false);
      handleEditShelf(arrangeData);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex flex-col gap-2 pb-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon icon={faSharedShelf} size={24} color="primary" />
          <span>Shelves</span>
        </div>
        <button
          onClick={() => setShowSharedForm(true)}
          className={`flex items-center gap-1 cursor-pointer outline-none border-none ${!editMeetupId ? "opacity-50 !cursor-not-allowed" : ""}`} // Add styles for disabled state
          disabled={!editMeetupId} // Disable button if editMeetupId is not present
        >
          <Icon icon={faPlus} size={12} color="primary" />
          <span className="text-primary text-sm">Add Shelf</span>
        </button>
      </div>
      <p className="text-sm">
        {editMeetupId
          ? "Add shared shelf to make content available during this meeting. Only flow-enable shelves from parent spaces and rooms can be added."
          : "Add shared shelf to make content available during this meeting after created meetup"}
      </p>

      <div className="flex flex-col gap-2">
        {meetupShelf.map((shelf) => {
          const {
            archiveName,
            alreadyExists,
            archiveType,
            source,
            sourceFrom,
            _id,
            archiveSettingInfo,
            archiveAccess,
          } = shelf;
          const icon = FlowDict[archiveType || ""];
          return (
            <div
              key={shelf?._id}
              className="flex items-center justify-between p-2 bg-gray-100 rounded-md group"
            >
              <h5 className="w-1/2 ">
                {icon && <Icon icon={icon} size={16} className="mr-1" />}
                {archiveName}
              </h5>
              <span className="w-1/2">
                {sourceFrom && (
                  <Icon icon={IconDict[sourceFrom]} className="mr-2" />
                )}
                {capitalizeFirstLetter((sourceFrom || "").toLowerCase())}
              </span>
              <span className="flex items-center gap-4">
                {capitalizeFirstLetter(
                  (
                    archiveAccess ||
                    archiveSettingInfo?.archiveAccess ||
                    ""
                  ).toLowerCase(),
                )}
                {editMeetupId && shelf?.shelfId && (
                  <Icon
                    onClick={() => handleEditShelf(shelf)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200  cursor-pointer"
                    icon={faPen}
                    color="primary"
                  />
                )}
                <Icon
                  onClick={() => removeShelf(shelf?.shelfId, _id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pr-2 cursor-pointer"
                  icon={faTrash}
                  color="primary"
                />
              </span>
            </div>
          );
        })}
      </div>
      <Modal
        width={"37.5000rem"}
        close={false}
        show={showCreateForm}
        hideModal={() => setShowCreateForm(false)}
      >
        <ShelfForm
          id={editShelf?.shelfId}
          form={{
            name: editShelf?.archiveName!,
            description: editShelf?.description,
          }}
          defaultShelfType={editShelf?.archiveAccess!}
          defaultViewOnly={editShelf?.viewOnly!}
          defaultFlowType={editShelf?.archiveType!}
          contentDefaultAccess={editShelf?.contentDefaultAccess}
          hideModal={() => setShowCreateForm(false)}
          callBackAfterEdit={(value) => {
            setMeetupShelf((pre) =>
              pre?.map((shelf) =>
                shelf?.shelfId === value?.id ? { ...shelf, ...value } : shelf,
              ),
            );
            setShowCreateForm(false);
          }}
        />
      </Modal>
      <Modal
        width="37.5000rem"
        close={false}
        show={showSharedForm}
        hideModal={() => setShowSharedForm(false)}
      >
        <ShareShelf
          selectedState={[shelf, setShelf]}
          showForm={onShowForm}
          hideModal={() => setShowSharedForm(false)}
        />
      </Modal>
    </div>
  );
};

export default AddMeetupShelf;
