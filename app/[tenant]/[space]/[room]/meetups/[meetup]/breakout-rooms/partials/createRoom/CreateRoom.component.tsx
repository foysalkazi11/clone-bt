import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import styles from "./CreateRoom.module.scss";
import { z } from "zod";

const meetupDetailsSchema = z.object({
  roomName: z.string(),
  description: z.string().nullable(),
  limit: z.string().nullable(),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  roomName: "",
  description: "",
  limit: "",
};

const CreateBreakoutRoom = () => {
  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  const onSubmit = (data: TMeetupDetails) => {
    console.log(data);
  };

  return (
    <div className={styles.createBreakoutRoomContainer}>
      <h2 className={styles.createBreakoutRoomContainer__title}>Create Room</h2>
      <FormProvider {...methods}>
        <form
          className={styles.createBreakoutRoomContainer__formContainer}
          onSubmit={methods.handleSubmit(onSubmit)}
        >
          <Textfield
            className={styles.createBreakoutRoomContainer__input}
            name="roomName"
            label="Rome Name"
          />
          <Textarea name="description" label="Description" />
          <Textfield
            style={{ maxWidth: "6.2500rem" }}
            type="number"
            label="Limit"
            name="limit"
          />

          <fieldset className={styles.createBreakoutRoomContainer__submitBtn}>
            <Button
              type="submit"
              align="center"
              variant="contained"
              color="secondary"
              width={220}
            >
              {"Save Room"}
            </Button>
          </fieldset>
        </form>
      </FormProvider>
    </div>
  );
};

export default CreateBreakoutRoom;
