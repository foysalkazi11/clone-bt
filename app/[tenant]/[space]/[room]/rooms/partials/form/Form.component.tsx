import { useMutation } from "@apollo/client";
import { useUser } from "context/Auth.context";
import React, { Fragment, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import styles from "./Form.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import { CREATE_ROOM } from "@graphql/room.graphql";
import publish from "utils/publish";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { AccessStatus } from "@type/graphql";

const createRoomSchema = z.object({
  name: z.string().trim().min(1, { message: "Required" }),
  description: z.string(),
  isPrivate: z.boolean(),
  // isActive: z.boolean(),
  isRequestAccess: z.boolean(),
  isSendNotification: z.boolean(),
});
type TCreateRoom = z.infer<typeof createRoomSchema>;

const defaultRoom: TCreateRoom = {
  name: "",
  description: "",
  isPrivate: false,
  // isActive: false,
  isRequestAccess: false,
  isSendNotification: false,
};

const RoomForm = ({
  spaceId,
  onClose,
}: {
  spaceId: string;
  onClose: () => void;
}) => {
  const { id } = useUser();
  const methods = useForm({
    defaultValues: useMemo(() => defaultRoom, []),
    resolver: zodResolver(createRoomSchema),
  });

  const [toggler, setToggler] = useState(true);
  // const [isActive, setIsActive] = useState(false);

  const [createRoom, createState] = useMutation(CREATE_ROOM, {
    update: (cache, { data }) => {
      if (data?.createNewSpaceRoom) {
        // const room = {
        //   ...data.createNewSpaceRoom,
        //   accessStatus: AccessStatus.Enter,
        // };
        cache.modify({
          fields: {
            getAllSpaceRooms(existing) {
              return [data.createNewSpaceRoom, ...existing];
            },
          },
        });
      }
    },
  });

  const onSubmit = async (data: TCreateRoom) => {
    const { isRequestAccess, isSendNotification, ...rest } = data;
    const meetupSolutions = {
      meet: false,
      meetings: true,
      webinars: false,
      broadCast: false,
    };

    await publish({
      mutate: createRoom,
      state: createState,
      variables: {
        data: {
          createdBy: id,
          spaceSlug: spaceId,
          meetupSolutions,
          // isActive,
          ...rest,
        },
      },
      success: "Created Room",
      onSuccess: () => {
        methods.reset(defaultRoom);
        // setIsActive(false);
        onClose();
      },
    });
  };

  return (
    <Fragment>
      <Actionbar title="Create Room" onSearch={() => {}}>
        <IconButton icon={faTimes} variant="outline" onClick={onClose} />
      </Actionbar>
      <div className={styles.form}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="About"
          rightToggleHeading="Settings"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <div className={styles.form__body}>
              {toggler ? (
                <Fragment>
                  <Textfield name="name" label="Room Name" />
                  <Textarea name="description" label="Description" />
                  <CheckboxPermission
                    name="isPrivate"
                    title="Private"
                    description="Only participants added to this room will have access"
                  />
                </Fragment>
              ) : (
                <Fragment>
                  <CheckboxPermission
                    name="isRequestAccess"
                    title="Request Access"
                    description="Non-participants can request access"
                  />
                  <CheckboxPermission
                    name="isSendNotification"
                    title="Send Notification"
                    description="Send notice to participants"
                  />
                </Fragment>
              )}
            </div>
            <button
              className={styles.form__button}
              // onClick={methods.handleSubmit(onSubmit)}
              type="submit"
              disabled={createState.loading}
            >
              {createState.loading ? <Spinner /> : "Save Room"}
            </button>
          </form>
        </FormProvider>
      </div>
    </Fragment>
  );
};

type CheckboxPermission = {
  // checked: boolean;
  // onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name: string;
  title: string;
  description: string;
};

const CheckboxPermission = ({
  name = "",
  title,
  description,
}: CheckboxPermission) => {
  return (
    <div className={styles.settings}>
      <Checkbox
        name={name}

        // checked={isActive}
        // onChange={(e) => setIsActive(e.target.checked)}
      />
      <div className={styles.settings__label}>
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default RoomForm;
