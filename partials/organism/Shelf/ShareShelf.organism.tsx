"use client";

import { useQuery, useMutation, useLazyQuery } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import {
  CREATE_SHELF_VERSION,
  GET_ARCHIVE,
  GET_SHARE_SHELF_SUGGESTIONS,
} from "@graphql/shelf.graphql";
import React, { useEffect, useMemo, useState } from "react";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faMagnifyingGlass, faTimes } from "@fortawesome/pro-regular-svg-icons";

import { useRoom } from "context/Room.context";
import { BasicSpaceArchive, ShareShelfSuggestionsQuery } from "@type/graphql";

import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faSharedShelf } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import Table from "@atomic/molecules/Table/Table.component";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import ShelfForm from "./ShelfForm.organism";
import { useParams } from "next/navigation";
import { FlowDict, IconDict } from "data/shelf";
import styles from "./ShareShelf.module.scss";

interface AddSharedShelfProps {
  hideModal: ModalProps["hideModal"];
}
const AddSharedShelf = (props: AddSharedShelfProps) => {
  const { hideModal } = props;
  const [showForm, setShowForm] = useState(false);
  const [shelf, setShelf] = useState<string>("");
  const { space: spaceId } = useParams<Params>();
  const { slug: roomSlug } = useRoom();
  const { scheduleMeetId } = useMeetupContext();

  const [getArchive, { data }] = useLazyQuery(GET_ARCHIVE);

  const [createShelfVersion, { loading }] = useMutation(CREATE_SHELF_VERSION, {
    update: (cache, { data }) => {
      cache.modify({
        fields: {
          getAllSpaceArchives(existing = []) {
            return [...existing, data?.createNewShelfVersion];
          },
        },
      });
    },
  });

  const onShowForm = async (shelf: string) => {
    if (!shelf) return;
    setShowForm(true);
    const { data } = await createShelfVersion({
      variables: {
        input: {
          spaceSlug: spaceId,
          roomSlug,
          archiveId: shelf,
          meetId: scheduleMeetId || "",
        },
      },
    });

    if (!data?.createNewShelfVersion._id) return;
    await getArchive({
      variables: {
        archiveId: data?.createNewShelfVersion._id,
      },
    });
  };

  const onHideForm = () => {
    setShowForm(false);
    hideModal!();
  };

  const shelfData = data?.getASpaceArchiveById!;
  return showForm && shelfData ? (
    <ShelfForm
      id={shelfData._id}
      form={{
        name: shelfData.archiveInfo.archiveName,
        description: shelfData.archiveInfo.description,
      }}
      defaultShelfType={shelfData.settings.archiveAccess!}
      defaultViewOnly={shelfData.archiveInfo.viewOnly!}
      defaultFlowType={shelfData.archiveInfo.archiveType!}
      contentDefaultAccess={shelfData?.archiveInfo?.defaultMediaAccess!}
      hideModal={onHideForm}
    />
  ) : (
    <ShareShelf
      selectedState={[shelf, setShelf]}
      showForm={onShowForm}
      hideModal={onHideForm}
    />
  );
};

export default AddSharedShelf;

type ArchiveFormProps = {
  selectedState: [string, Dispatch<string>];
  showForm: (shelf: string, data?: BasicSpaceArchive) => void;
  hideModal?: ModalProps["hideModal"];
};

type Suggestion =
  ShareShelfSuggestionsQuery["getAllSpaceArchivesForCreatingVersion"][number];

export const ShareShelf = (props: ArchiveFormProps) => {
  const { selectedState, hideModal, showForm } = props;
  const { space: spaceId } = useParams<Params>();
  const { slug: roomSlug } = useRoom();
  const [query, setQuery] = useState("");
  const [archive, setArchive] = useState<string>("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [singleSpaceArchive, setSingleSpaceArchive] = useState<
    BasicSpaceArchive | undefined
  >();
  const { meetupId, currentMeetups, isMeetup } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  const meetId = useMemo(
    () =>
      isMeetup && currentMeetup?.type === AVMeetupType.ScheduledMeeting
        ? meetupId
        : "",
    [currentMeetup?.type, isMeetup, meetupId],
  );

  const { data } = useQuery(GET_SHARE_SHELF_SUGGESTIONS, {
    variables: {
      getAllSpaceArchivesForCreatingVersionInput2: {
        spaceId,
        meetId,
        roomSlug,
        limit: 100,
        page: 1,
        filter: {
          searchTerm: query,
        },
      },
    },
    fetchPolicy: "no-cache",
  });

  const onSelectShelf = (id: string, data?: BasicSpaceArchive) => {
    console.log(id, data);
    setArchive(id);
    if (data) {
      setSingleSpaceArchive(data);
    }
  };

  const rows = useMemo(
    () => data?.getAllSpaceArchivesForCreatingVersion || [],
    [data],
  );
  const columns = useMemo(() => getColumns(archive, onSelectShelf), [archive]);

  const table = useReactTable({
    data: rows,
    columns: columns,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    state: {
      sorting,
    },
  });
  return (
    <div className={styles.shelf}>
      <div className="flex items-center justify-between mb-7">
        <h3 className={styles.shelf__title}>
          <Icon
            icon={faSharedShelf}
            size={24}
            className="mr-2"
            color="primary"
          />
          Add Shared Shelf
        </h3>
        {hideModal && (
          <IconButton
            size={24}
            iconSize={16}
            variant="gray"
            iconColor="gray"
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </div>
      <fieldset className={styles.shelf__search}>
        <input
          placeholder="Search"
          onChange={(e) => {
            setQuery(e.target.value);
          }}
        />
        <Icon icon={faMagnifyingGlass} />
      </fieldset>
      <div className="mt-5 mb-2">
        <Table
          table={table}
          pagination={false}
          totalCount={rows.length}
          className={styles.table}
        />
      </div>
      <button
        className={styles.shelf__btn}
        disabled={!archive}
        onClick={() => showForm(archive, singleSpaceArchive)}
      >
        Next
      </button>
    </div>
  );
};

const columnHelper = createColumnHelper<Suggestion>();

const getColumns = (
  selected: string,
  onSelectShelf: (id: string, data?: BasicSpaceArchive) => void,
) => [
  columnHelper.accessor("_id", {
    header: "",
    size: 30,
    enableSorting: false,

    cell: (info) => {
      const original = info.row.original;
      const id = original._id!;
      const isExist = original.alreadyExists!;
      return (
        <label htmlFor={id} className={`${styles.custom_radio}`}>
          <input
            type="radio"
            name="shelf"
            id={id}
            value={id}
            checked={selected === id}
            disabled={isExist}
            onChange={(e) => {
              onSelectShelf(e.target.value, original);
            }}
          />
          <div
            className={`${styles.custom_radio_content}  ${isExist ? styles.disabled : ""}`}
          ></div>
        </label>
      );
    },
  }),
  columnHelper.accessor("archiveName", {
    header: "SHELF NAME",
    cell: (info) => {
      const archiveName = info.getValue();
      const archiveType = info.row?.original?.archiveType;
      const icon = archiveType && FlowDict[archiveType];
      return (
        <h5>
          {icon && <Icon icon={icon} size={16} className="mr-1" />}
          {archiveName}
        </h5>
      );
    },
  }),
  columnHelper.accessor("source", {
    header: "LOCATION",
    enableSorting: false,
    cell: (info) => {
      const sourceFrom = info.row.original.sourceFrom;
      return (
        <span>
          {sourceFrom && <Icon icon={IconDict[sourceFrom]} className="mr-2" />}
          {info.getValue()}
        </span>
      );
    },
  }),
];
