"use client";

import { useQuery, useMutation } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import {
  CREATE_SHELF_VERSION,
  GET_SHARE_SHELF_SUGGESTIONS,
} from "@graphql/shelf.graphql";
import React, { useMemo, useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

import { z } from "zod";

import styles from "./ShareShelf.module.scss";
import { useRoom } from "context/Room.context";
import { SpaceAccessEnum } from "@type/graphql";

import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";

const archiveSchema = z.object({
  name: z.string(),
  description: z.string(),
  isPrivate: z.boolean(),
});

type TArchive = z.infer<typeof archiveSchema>;

type ArchiveFormProps = {
  spaceId: string;
  isEdit?: boolean;
  shelf?:
    | (TArchive & {
        id: string;
        groupIds: any[];
        users: any[];
        access: SpaceAccessEnum;
      })
    | null;
  hideModal?: ModalProps["hideModal"];
  onSuccess?: () => void;
};

const ShareShelf = (props: ArchiveFormProps) => {
  const { spaceId, hideModal } = props;
  const { slug: roomSlug } = useRoom();
  const [query, setQuery] = useState("");
  const [archives, setArchives] = useState("");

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

  const onCreateVersion = () => {
    if (archives.length === 0) return;
    createShelfVersion({
      variables: {
        input: {
          spaceSlug: spaceId,
          roomSlug,
          archiveId: archives[0],
        },
      },
    });
  };

  const onSelectShelf = (id: string) => {
    setArchives(id);
  };

  return (
    <div className={styles.shelf}>
      <div className="d-flex ai-center jc-between mb-30">
        <h3 className={styles.shelf__title}>Add Shared Shelf</h3>
        {hideModal && (
          <IconButton
            size={24}
            iconSize={16}
            variant="secondaryLight"
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </div>
      <input
        placeholder="Search"
        className={styles.shelf__search}
        onChange={(e) => {
          if (e.target.value) {
            setQuery(e.target.value);
          }
        }}
      />
      <table className={styles.shelf__list}>
        {data?.getAllSpaceArchivesForCreatingVersion.map((archive) => (
          <tr key={archive._id}>
            <td>
              <Checkbox
                label={archive.archiveName}
                checked={archives === archive._id}
                onChange={() => onSelectShelf(archive._id)}
              />
            </td>
            <td>{archive.source}</td>
          </tr>
        ))}
      </table>
      <button className={styles.shelf__btn} onClick={onCreateVersion}>
        Save
      </button>
    </div>
  );
};

export default ShareShelf;
