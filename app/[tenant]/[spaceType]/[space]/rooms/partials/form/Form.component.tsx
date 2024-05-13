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

const defaultRoom = {
  name: "",
  description: "",
};

const RoomForm = ({ spaceId, onClose }: { spaceId: string; onClose: () => void }) => {
  const { id } = useUser();
  const methods = useForm({
    defaultValues: useMemo(() => defaultRoom, []),
  });

  const [toggler, setToggler] = useState(true);
  const [isActive, setIsActive] = useState(false);

  const [createRoom, createState] = useMutation(CREATE_ROOM);

  const onSubmit = async (data: any) => {
    await publish({
      mutate: createRoom,
      state: createState,
      variables: {
        data: {
          createdBy: id,
          spaceSlug: spaceId,
          isActive,
          ...data,
        },
      },
      success: "Created Room",
      onSuccess: () => {
        methods.reset(defaultRoom);
        setIsActive(false);
        onClose();
      },
    });
  };

  return (
    <Fragment>
      <Actionbar title="Events" onSearch={() => {}}>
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
          <div className={styles.form__body}>
            {toggler ? (
              <Fragment>
                <Textfield name="name" label="Room Name" className="mb-30" />
                <Textarea name="description" label="Description" />
              </Fragment>
            ) : (
              <div className={styles.settings}>
                <Checkbox checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                <div className={styles.settings__label}>
                  <h5>Stream Active</h5>
                  <p>Participants post are visible to other when active. Only bot is engaged when inactive</p>
                </div>
              </div>
            )}
          </div>
          <button className={styles.form__button} onClick={methods.handleSubmit(onSubmit)}>
            Save Room
          </button>
        </FormProvider>
      </div>
    </Fragment>
  );
};

export default RoomForm;
