"use client";

import { useQuery, useMutation, useLazyQuery } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE, EDIT_SHELF } from "@graphql/shelf.graphql";
import React, { Fragment, useEffect, useMemo, useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { toastSuccess } from "library/toast";

import styles from "./ShelfForm.module.scss";
import { useRoom } from "context/Room.context";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import {
  ArchiveTypeEnum,
  ChatHistoryEnum,
  SpaceAccessEnum,
} from "@type/graphql";
import MentionInput from "../Mention/Mention.component";
import GroupInput from "../Mention/Group.component";
import { VIEW_ITEMS_IN_A_USER_GROUP } from "@graphql/collection.graphql";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";

const archiveSchema = z.object({
  name: z.string(),
  description: z.string(),
  isPrivate: z.boolean(),
});
type TArchive = z.infer<typeof archiveSchema>;
const archiveDefault: TArchive = {
  name: "",
  description: "",
  isPrivate: false,
};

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

const ShelfForm = (props: ArchiveFormProps) => {
  const { isEdit, spaceId, shelf, hideModal, onSuccess } = props;
  const { slug: roomSlug } = useRoom();
  const [shelfType, setShelfType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [flowType, setFlowType] = useState<ArchiveTypeEnum>(
    ArchiveTypeEnum.ViewOnly,
  );
  const [participants, setParticipants] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);

  const methods = useForm<TArchive>({
    resolver: zodResolver(archiveSchema),
    defaultValues: archiveDefault,
  });

  const { meetupId, currentMeetups, isMeetup } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  const meetId = useMemo(
    () =>
      isMeetup && currentMeetup?.type === AVMeetupType.ScheduledMeeting
        ? meetupId
        : "",
    [currentMeetup?.type, isMeetup, meetupId],
  );

  const [createShelf] = useMutation(CREATE_ARCHIVE, {
    update: (cache, { data }) => {
      cache.modify({
        fields: {
          getAllSpaceArchives(existing = []) {
            return [...existing, data?.createNewSpaceArchive];
          },
        },
      });
    },
  });
  const [editShelf] = useMutation(EDIT_SHELF, {
    update: (cache, { data }) => {
      cache.modify({
        id: `SpaceArchive:${shelf?.id}`,
        fields: {
          getASpaceArchiveById(existing) {
            return {
              ...existing,
            };
          },
        },
      });
    },
  });

  useEffect(() => {
    if (isEdit && shelf) {
      setShelfType(shelf.access);
      setGroups(shelf.groupIds);
      setParticipants([]);
      methods.reset(shelf);
    }
  }, [isEdit, shelf, methods]);

  const onCreate: SubmitHandler<TArchive> = async (data) => {
    try {
      // const userIds = await getGroupUsers({
      //   variables: {
      //     input: {
      //       slug:
      //     }
      //   }
      // })
      if (isEdit && shelf?.id) {
        await editShelf({
          variables: {
            input: {
              archiveId: shelf.id,
              editableObject: {
                archiveName: data.name,
                archiveType: flowType,
                description: data.description,
                access: shelfType,
                users: participants.map((user) => user._id),
                groupIds: groups.map((group) => group?._id),
              },
            },
          },
        });
      } else {
        await createShelf({
          variables: {
            data: {
              spaceSlug: spaceId,
              roomSlug,
              archiveName: data.name,
              archiveType: flowType,
              description: data.description,
              access: shelfType,
              users: participants.map((user) => user._id),
              groupIds: groups.map((group) => group?._id),
              meetId,
            },
          },
        });
      }
      if (hideModal) hideModal();
      if (onSuccess) onSuccess();
      toastSuccess(`${isEdit ? "Edited" : "Created"} shelf successfully`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.shelf}>
      <div className="d-flex ai-center jc-between mb-30">
        <h3 className={styles.shelf__title}>
          {isEdit ? "Edit" : "Create"} Shelf
        </h3>

        {hideModal && (
          <IconButton
            size={24}
            iconSize={16}
            variant="secondaryLight"
            //className={styles.shelf__close}
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </div>

      <FormProvider {...methods}>
        <div className="flex ai-center mb-30">
          <RadioButton
            options={ARCHIVE_TYPE}
            selected={flowType}
            onChange={(e) => setFlowType(e.target.value as ArchiveTypeEnum)}
          />
        </div>
        <Textfield label="Name" name="name" className="mb-20" />
        <Textarea label="Description" name="description" />
        <fieldset className={styles.shelf__access}>
          <p>Content Access</p>
          <RadioButton
            size={10}
            options={CONTENT_ACCESS}
            selected={shelfType}
            onChange={(e) => setShelfType(e.target.value as SpaceAccessEnum)}
          />
          {shelfType !== SpaceAccessEnum.Public && (
            <Fragment>
              {/* <MentionInput
                selectedUsers={participants}
                setSelectedUsers={setParticipants}
              /> */}
              <GroupInput groups={groups} setGroups={setGroups} />
            </Fragment>
          )}
        </fieldset>

        <button
          className={styles.shelf__btn}
          onClick={methods.handleSubmit(onCreate)}
        >
          Save
        </button>
      </FormProvider>
    </div>
  );
};

const ARCHIVE_TYPE = [
  { id: "Flow Up", value: ArchiveTypeEnum.FlowUp },
  { id: "Flow Down", value: ArchiveTypeEnum.FlowDown },
  { id: "View Only", value: ArchiveTypeEnum.ViewOnly },
];

const CONTENT_ACCESS = [
  { id: "Open", value: SpaceAccessEnum.Public },
  { id: "Private", value: SpaceAccessEnum.Private },
  { id: "Secret", value: SpaceAccessEnum.Secret },
];

export default ShelfForm;
