"use client";

import { useMutation } from "@apollo/client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE, EDIT_SHELF } from "@graphql/shelf.graphql";
import React, { useEffect, useMemo, useState } from "react";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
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
import { CONTENT_ACCESS } from "data/access";
import { ARCHIVE_TYPE } from "data/shelf";
import { useUser } from "context/Auth.context";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";

const archiveSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  archiveAccess: z.nativeEnum(SpaceAccessEnum).optional(),
  contentDefaultAccess: z.nativeEnum(SpaceAccessEnum).optional(),
  flowType: z.nativeEnum(ArchiveTypeEnum).optional(),
  viewOnly: z.boolean().optional(),
});
type TArchive = z.infer<typeof archiveSchema>;
const archiveDefault: TArchive = {
  name: "",
  description: "",
  archiveAccess: SpaceAccessEnum.Public,
  contentDefaultAccess: SpaceAccessEnum.Secret,
  flowType: ArchiveTypeEnum.NoFlow,
  viewOnly: false,
};

type ArchiveFormProps = {
  id?: string;
  form?: TArchive;
  defaultShelfType?: SpaceAccessEnum;
  defaultFlowType?: ArchiveTypeEnum;
  contentDefaultAccess?: SpaceAccessEnum;
  defaultViewOnly?: boolean;
  hideModal?: ModalProps["hideModal"];
  onSuccess?: () => void;
  callBackAfterEdit?: (value: TArchive & { id: string }) => void;
};

const ShelfForm = (props: ArchiveFormProps) => {
  const {
    id,
    form,
    defaultShelfType,
    defaultFlowType,
    defaultViewOnly,
    contentDefaultAccess = SpaceAccessEnum.Secret,
    hideModal,
    onSuccess,
    callBackAfterEdit = () => {},
  } = props;

  const isEdit = (id && id !== "") || false;

  const { id: userId } = useUser();
  const { slug: roomSlug } = useRoom();

  // const [shelfType, setShelfType] = useState<SpaceAccessEnum>(
  //   SpaceAccessEnum.Public,
  // );
  // const [flowType, setFlowType] = useState<ArchiveTypeEnum>(
  //   ArchiveTypeEnum.NoFlow,
  // );
  // const [viewOnly, setViewOnly] = useState<boolean>(false);

  const { space: spaceId, chat } = useParams<Params>();
  const methods = useForm<TArchive>({
    resolver: zodResolver(archiveSchema),
    defaultValues: archiveDefault,
  });

  const flowTypeWatch = methods.watch("flowType");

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
      methods.reset({
        ...form,
        flowType: defaultFlowType!,
        archiveAccess: defaultShelfType!,
        viewOnly: defaultViewOnly!,
        contentDefaultAccess: contentDefaultAccess!,
      });
      // setShelfType(defaultShelfType!);
      // setFlowType(defaultFlowType!);
      // setViewOnly(defaultViewOnly!);
    }
  }, [
    isEdit,
    methods,
    form,
    defaultShelfType,
    defaultFlowType,
    defaultViewOnly,
    contentDefaultAccess,
  ]);

  const onCreate: SubmitHandler<TArchive> = async (data) => {
    try {
      if (isEdit) {
        await editShelf({
          variables: {
            input: {
              archiveId: id!,
              editableObject: {
                // access: shelfType,
                // viewOnly: viewOnly,
                access: data?.archiveAccess,
                viewOnly: data?.viewOnly,
                defaultMediaAccess: data?.contentDefaultAccess,
              },
            },
          },
        });
        callBackAfterEdit({ ...data, id: id! });
        toastSuccess(`Edited shelf successfully`);
      } else {
        await createShelf({
          variables: {
            data: {
              spaceSlug: spaceId,
              roomSlug,
              archiveName: data.name,
              archiveType: chat ? ArchiveTypeEnum.FlowDown : data?.flowType,
              description: data.description,
              access: chat ? SpaceAccessEnum.Private : data?.archiveAccess,
              users: [],
              groupIds: [],
              personalMessageId: chat ? userId : null,
              meetId,
              viewOnly: data?.viewOnly,
              defaultMediaAccess: data?.contentDefaultAccess,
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
      <div className="flex items-center justify-between mb-7">
        <h3 className={styles.shelf__title}>
          <Icon icon={faFolders} size={24} className="mr-2" color="primary" />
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
        {!chat && (
          <fieldset className={styles.shelf__access}>
            <p>Flow</p>
            <div className="flex items-center justify-between">
              <RadioButton
                disabled={isEdit}
                options={ARCHIVE_TYPE}
                name="flowType"
                selected={flowTypeWatch}
                // selected={flowType}
                // onChange={(e) => setFlowType(e.target.value as ArchiveTypeEnum)}
              />
            </div>
          </fieldset>
        )}
        <Textfield
          label="Name"
          name="name"
          className="mb-5"
          disabled={isEdit}
        />
        <Textarea
          label="Description"
          name="description"
          className="mb-5"
          disabled={isEdit}
        />
        {!chat && (
          <fieldset className={styles.shelf__access}>
            <p>Access</p>
            <div className="flex items-center justify-between gap-4">
              <Dropdown
                label="Shelf"
                className="w-[150px]"
                options={CONTENT_ACCESS}
                name="archiveAccess"
                showPlaceholderLabel={false}
              />
              <Dropdown
                label="Content Default"
                className="w-[150px]"
                options={CONTENT_ACCESS}
                name="contentDefaultAccess"
                showPlaceholderLabel={false}
              />
              {/* <RadioButton
                size={10}
                options={CONTENT_ACCESS}
                selected={shelfType}
                onChange={(e) =>
                  setShelfType(e.target.value as SpaceAccessEnum)
                }
              /> */}
              <Checkbox
                label="View Only"
                name="viewOnly"
                // checked={viewOnly}
                // onChange={(e) => setViewOnly(e.target.checked)}
              />
            </div>
          </fieldset>
        )}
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

export default ShelfForm;
