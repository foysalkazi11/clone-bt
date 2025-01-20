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
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faArrowCircleDown,
  faFolders,
  faGrid2,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";

import { z } from "zod";

import styles from "./ShareShelf.module.scss";
import { useRoom } from "context/Room.context";
import {
  ArchiveTypeEnum,
  ShareShelfSuggestionsQuery,
  ShelfTypeEnum,
  SpaceAccessEnum,
} from "@type/graphql";

import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faBtHub,
  faFolderShortcut,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import Table from "@atomic/molecules/Table/Table.component";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import ShelfForm from "./ShelfForm.organism";
import { useParams } from "next/navigation";
import {
  faArrowCircleUp,
  faDoorOpen,
  faMagnifyingGlass,
  IconDefinition,
} from "@fortawesome/pro-light-svg-icons";

interface AddSharedShelfProps {
  hideModal: ModalProps["hideModal"];
}
const AddSharedShelf = (props: AddSharedShelfProps) => {
  const { hideModal } = props;
  const [showForm, setShowForm] = useState(false);
  const [shelf, setShelf] = useState<string>("");
  const { space: spaceId } = useParams<Params>();
  const { slug: roomSlug } = useRoom();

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
  showForm: (shelf: string) => void;
  hideModal?: ModalProps["hideModal"];
};

type Suggestion =
  ShareShelfSuggestionsQuery["getAllSpaceArchivesForCreatingVersion"][number];

const ShareShelf = (props: ArchiveFormProps) => {
  const { selectedState, hideModal, showForm } = props;
  const { space: spaceId } = useParams<Params>();
  const { slug: roomSlug } = useRoom();
  const [query, setQuery] = useState("");
  const [archive, setArchive] = useState<string>("");
  const [sorting, setSorting] = useState<SortingState>([]);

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
  });

  const onSelectShelf = (id: string) => {
    console.log(id);
    setArchive(id);
  };

  const table = useReactTable({
    data: data?.getAllSpaceArchivesForCreatingVersion || [],
    columns: getColumns(archive, onSelectShelf),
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
      <div className="d-flex ai-center jc-between mb-30">
        <h3 className={styles.shelf__title}>
          <Icon
            icon={faFolderShortcut}
            size={24}
            className="mr-10"
            color="primary"
          />
          Add Shared Shelf
        </h3>
        {hideModal && (
          <IconButton
            size={24}
            iconSize={16}
            variant="fade"
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </div>
      <fieldset className={styles.shelf__search}>
        <input
          placeholder="Search"
          onChange={(e) => {
            if (e.target.value) {
              setQuery(e.target.value);
            }
          }}
        />
        <Icon icon={faMagnifyingGlass} />
      </fieldset>
      <div className="mt-20 mb-10">
        <Table table={table} pagination={false} className={styles.table} />
      </div>
      <button className={styles.shelf__btn} onClick={() => showForm(archive)}>
        Next
      </button>
    </div>
  );
};

const columnHelper = createColumnHelper<Suggestion>();

const getColumns = (selected: string, onSelectShelf: (id: string) => void) => [
  columnHelper.accessor("_id", {
    header: "",
    size: 30,
    cell: (info) => {
      const id = info.row.original._id!;
      const isExist = info.row.original.alreadyExists!;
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
              onSelectShelf(e.target.value);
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
      return (
        <h5>
          {archiveType && (
            <Icon icon={FlowDict[archiveType]} size={16} className="mr-5" />
          )}
          {archiveName}
        </h5>
      );
    },
  }),
  columnHelper.accessor("source", {
    header: "LOCATION",
    size: 100,
    cell: (info) => {
      const sourceFrom = info.row.original.sourceFrom;
      return (
        <span>
          {sourceFrom && <Icon icon={IconDict[sourceFrom]} className="mr-10" />}
          {info.getValue()}
        </span>
      );
    },
  }),
];

const FlowDict: { [key: string]: TFontawesomeIcon } = {
  [ArchiveTypeEnum.NoFlow]: faFolders,
  [ArchiveTypeEnum.FlowUp]: faArrowCircleUp,
  [ArchiveTypeEnum.FlowDown]: faArrowCircleDown,
  [ArchiveTypeEnum.FullFlow]: faArrowCircleDown,
};
const IconDict: { [key: string]: TFontawesomeIcon } = {
  [ShelfTypeEnum.Hub]: faBtHub,
  [ShelfTypeEnum.Space]: faGrid2,
  [ShelfTypeEnum.Room]: faDoorOpen,
  [ShelfTypeEnum.Meet]: faDoorOpen,
};
