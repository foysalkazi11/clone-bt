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
import AddMember, {
  AddUserSuggestion,
} from "@atomic/organism/AddMember/AddMember.organism";
import { ARCHIVE_TYPE } from "data/shelf";
import { CONTENT_ACCESS } from "data/access";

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
  isSource: boolean;
  hideModal?: ModalProps["hideModal"];
  onSuccess?: () => void;
};

const ShelfForm = (props: ArchiveFormProps) => {
  const { isEdit, shelf, data, isSource, hideModal, onSuccess } = props;

  const { slug } = useTenant();

  const [viewOnly, setViewOnly] = useState<boolean>(false);
  const [shelfType, setShelfType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [flowType, setFlowType] = useState<ArchiveTypeEnum>(
    ArchiveTypeEnum.NoFlow,
  );
  const [users, setUsers] = useState<AddUserSuggestion[]>([]);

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
      setFlowType(data.archiveType!);
      setViewOnly(data.viewOnly!);
      setShelfType(shelf.access);
      methods.reset(shelf);
    }
  }, [isEdit, shelf, methods, data]);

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
              viewOnly: viewOnly,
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

  const sendInvitation = async () => {
    if (!shelf) return;
    try {
      const userlist: string[] = [];
      const grouplist: string[] = [];
      users.forEach((user) => {
        if (user.isGroup) grouplist.push(user._id);
        else userlist.push(user._id);
      });

      await editShelf({
        variables: {
          input: {
            archiveId: shelf.id,
            editableObject: {
              users: userlist,
              groupIds: grouplist,
            },
          },
        },
      });
      toastSuccess(`Sent invite successfully`);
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
                  <RadioButton
                    options={ARCHIVE_TYPE}
                    selected={flowType}
                    className="mt-20 mb-30"
                    disabled={!isSource}
                    onChange={(e) =>
                      setFlowType(e.target.value as ArchiveTypeEnum)
                    }
                  />
                  <Textfield
                    label="Name"
                    name="name"
                    className="mb-30"
                    disabled={!isSource}
                  />
                  <Textarea
                    label="Description"
                    name="description"
                    disabled={!isSource}
                  />
                  <button
                    className={styles.shelf__btn}
                    disabled={!isSource}
                    onClick={methods.handleSubmit(onCreate)}
                  >
                    Save
                  </button>
                </Fragment>
              ),
            },
            {
              label: "Access",
              content: (
                <Fragment>
                  <fieldset className={styles.shelf__access}>
                    <div className="flex ai-center jc-between">
                      <RadioButton
                        size={10}
                        options={CONTENT_ACCESS}
                        selected={shelfType}
                        onChange={(e) =>
                          setShelfType(e.target.value as SpaceAccessEnum)
                        }
                      />
                      <Checkbox
                        label="View Only"
                        checked={viewOnly}
                        onChange={(e) => setViewOnly(e.target.checked)}
                      />
                    </div>
                    <p className="mt-30 mb-10">Invite People and Groups</p>
                    <AddMember
                      className="mt-30"
                      usersState={[users, setUsers]}
                    />
                  </fieldset>
                  <button
                    className={styles.shelf__btn}
                    onClick={sendInvitation}
                  >
                    Sent Invitation
                  </button>
                </Fragment>
              ),
            },
          ]}
        />
      </FormProvider>
    </div>
  );
};

export default ShelfForm;
