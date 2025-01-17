"use client";

import { useQuery, useMutation, useLazyQuery } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE, EDIT_SHELF } from "@graphql/shelf.graphql";
import React, { Fragment, useEffect, useMemo, useState } from "react";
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
import {
  ArchiveTypeEnum,
  ChatHistoryEnum,
  GetArchiveQuery,
  SpaceAccessEnum,
} from "@type/graphql";
import { VIEW_ITEMS_IN_A_USER_GROUP } from "@graphql/collection.graphql";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import GroupInput from "@atomic/organism/Mention/Group.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";
import {
  Tab,
  TabContent,
  TabMenu,
} from "@atomic/molecules/Tab/Tabmenu.component";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";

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
  data: GetArchiveQuery["getASpaceArchiveById"]["archiveInfo"];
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

const TAB_OPTIONS = ["Details", "Access"] as const;
const ShelfForm = (props: ArchiveFormProps) => {
  const { isEdit, shelf, data, hideModal, onSuccess } = props;
  const { slug } = useTenant();

  const [tab, setTab] = useState<(typeof TAB_OPTIONS)[number]>(TAB_OPTIONS[0]);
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
    if (!shelf) return;
    try {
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
      if (hideModal) hideModal();
      if (onSuccess) onSuccess();
      toastSuccess(`Edited shelf successfully`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.shelf}>
      <div className="d-flex ai-center jc-between mb-30">
        <h3 className={styles.shelf__title}>
          <Icon icon={faFolders} size={24} className="mr-10" />
          {shelf?.name}
        </h3>
        <span>
          {data.createdBy && (
            <Avatar src={getAvatarPath(slug, data.createdBy)} size={30} />
          )}
        </span>
      </div>
      <FormProvider {...methods}>
        <Tabs
          centered
          ariaLabel="Latest Data from Participants"
          tabs={[
            {
              label: "Details",
              content: (
                <Fragment>
                  <div className="flex ai-center mt-20 mb-30">
                    <RadioButton
                      options={ARCHIVE_TYPE}
                      selected={flowType}
                      onChange={(e) =>
                        setFlowType(e.target.value as ArchiveTypeEnum)
                      }
                    />
                  </div>
                  <Textfield label="Name" name="name" className="mb-30" />
                  <Textarea label="Description" name="description" />
                </Fragment>
              ),
            },
            {
              label: "Access",
              content: (
                <fieldset className={styles.shelf__access}>
                  <RadioButton
                    size={10}
                    options={CONTENT_ACCESS}
                    selected={shelfType}
                    onChange={(e) =>
                      setShelfType(e.target.value as SpaceAccessEnum)
                    }
                  />
                  <p className="mt-30 mb-10">Invite People and Groups</p>
                  <GroupInput groups={groups} setGroups={setGroups} />
                </fieldset>
              ),
            },
          ]}
        />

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
  { id: "No Flow", value: ArchiveTypeEnum.ViewOnly },
];

const CONTENT_ACCESS = [
  { id: "Open", value: SpaceAccessEnum.Public },
  { id: "Private", value: SpaceAccessEnum.Private },
  { id: "Secret", value: SpaceAccessEnum.Secret },
];

export default ShelfForm;
