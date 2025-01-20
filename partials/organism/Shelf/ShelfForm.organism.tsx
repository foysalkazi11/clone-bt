"use client";

import { useMutation } from "@apollo/client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE, EDIT_SHELF } from "@graphql/shelf.graphql";
import React, { useEffect, useMemo, useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faFolders, faTimes } from "@fortawesome/pro-regular-svg-icons";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { toastSuccess } from "library/toast";

import styles from "./ShelfForm.module.scss";
import { useRoom } from "context/Room.context";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { ArchiveTypeEnum, SpaceAccessEnum } from "@type/graphql";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useParams } from "next/navigation";

const archiveSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TArchive = z.infer<typeof archiveSchema>;
const archiveDefault: TArchive = {
  name: "",
  description: "",
};

type ArchiveFormProps = {
  id?: string;
  form?: TArchive;
  defaultShelfType?: SpaceAccessEnum;
  defaultFlowType?: ArchiveTypeEnum;
  defaultViewOnly?: boolean;
  hideModal?: ModalProps["hideModal"];
  onSuccess?: () => void;
};

const ShelfForm = (props: ArchiveFormProps) => {
  const {
    id,
    form,
    defaultShelfType,
    defaultFlowType,
    defaultViewOnly,
    hideModal,
    onSuccess,
  } = props;

  const isEdit = (id && id !== "") || false;
  const { space: spaceId } = useParams<Params>();
  const { slug: roomSlug } = useRoom();
  const [shelfType, setShelfType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [flowType, setFlowType] = useState<ArchiveTypeEnum>(
    ArchiveTypeEnum.NoFlow,
  );
  const [viewOnly, setViewOnly] = useState<boolean>(false);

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

  const [editShelf] = useMutation(EDIT_SHELF);

  useEffect(() => {
    if (isEdit) {
      console.log(form);
      methods.reset(form);
      setShelfType(defaultShelfType!);
      setFlowType(defaultFlowType!);
      setViewOnly(defaultViewOnly!);
    }
  }, [
    isEdit,
    methods,
    form,
    defaultShelfType,
    defaultFlowType,
    defaultViewOnly,
  ]);

  const onCreate: SubmitHandler<TArchive> = async (data) => {
    try {
      if (isEdit) {
        await editShelf({
          variables: {
            input: {
              archiveId: id!,
              editableObject: {
                access: shelfType,
                viewOnly: viewOnly,
              },
            },
          },
        });
        toastSuccess(`Edited shelf successfully`);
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
              users: [],
              groupIds: [],
              meetId,
              viewOnly,
            },
          },
        });
        toastSuccess(`Created shelf successfully`);
      }
      if (hideModal) hideModal();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.shelf}>
      <div className="d-flex ai-center jc-between mb-30">
        <h3 className={styles.shelf__title}>
          <Icon icon={faFolders} size={24} className="mr-10" color="primary" />
          {isEdit ? "Edit" : "Create"} Shelf
        </h3>

        {hideModal && (
          <IconButton
            size={24}
            iconSize={16}
            variant="gray"
            iconColor="gray"
            //className={styles.shelf__close}
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </div>

      <FormProvider {...methods}>
        <fieldset className={styles.shelf__access}>
          <p>Flow</p>
          <div className="flex ai-center jc-between">
            <RadioButton
              disabled={isEdit}
              options={ARCHIVE_TYPE}
              selected={flowType}
              onChange={(e) => setFlowType(e.target.value as ArchiveTypeEnum)}
            />
          </div>
        </fieldset>

        <Textfield
          label="Name"
          name="name"
          className="mb-20"
          disabled={isEdit}
        />
        <Textarea
          label="Description"
          name="description"
          className="mb-20"
          disabled={isEdit}
        />
        <fieldset className={styles.shelf__access}>
          <p>Access</p>
          <div className="flex ai-center jc-between">
            <RadioButton
              size={10}
              options={CONTENT_ACCESS}
              selected={shelfType}
              onChange={(e) => setShelfType(e.target.value as SpaceAccessEnum)}
            />
            <Checkbox
              label="View Only"
              checked={viewOnly}
              onChange={(e) => setViewOnly(e.target.checked)}
            />
          </div>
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
  { id: "No Flow", value: ArchiveTypeEnum.NoFlow },
  { id: "Flow Down", value: ArchiveTypeEnum.FlowDown },
  { id: "Flow Up", value: ArchiveTypeEnum.FlowUp },
  { id: "Full Flow", value: ArchiveTypeEnum.FullFlow },
];

const CONTENT_ACCESS = [
  { id: "Open", value: SpaceAccessEnum.Public },
  { id: "Private", value: SpaceAccessEnum.Private },
  { id: "Secret", value: SpaceAccessEnum.Secret },
];

export default ShelfForm;
