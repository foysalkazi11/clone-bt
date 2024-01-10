import { useMutation } from "@apollo/client";
import React, { useState } from "react";

import { TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import { CREATE_SPACE_EVENT } from "@graphql/event.graphql";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSave } from "@fortawesome/pro-light-svg-icons";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import About from "./about/About.component";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Tickets from "./tickets/Ticket.component";
import { TEvent, eventSchema, eventDefault } from "./Form.schema";
import FormBuilder from "./formbuilder/FormBuilder.component";

interface EventFormProps {
  hideForm: () => void;
}

const EventForm = ({ hideForm }: EventFormProps) => {
  const [tabValue, setTabValue] = useState("about");

  const methods = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: eventDefault,
  });

  const [createEvent] = useMutation(CREATE_SPACE_EVENT);

  const onCreateEvent: SubmitHandler<TEvent> = (data) => {
    console.log(data);
    // createEvent({
    //   variables: {
    //     data: data,
    //   },
    //   onCompleted() {
    //     hideForm();
    //   },
    // });
  };

  return (
    <FormProvider {...methods}>
      <Actionbar title="Create Event">
        <IconButton icon={faSave} size={30} className="mr-10" onClick={methods.handleSubmit(onCreateEvent)} />
        <IconButton icon={faTimes} size={30} onClick={hideForm} />
      </Actionbar>
      <TabMenu
        fluid
        className="mt-20 ml-20 mr-20"
        variant="outlined"
        size="large"
        menus={["About", "Tickets", "Forms"]}
        value={tabValue}
        setTabValue={setTabValue}
      >
        <About active={tabValue} />
        <Tickets active={tabValue} />
        <FormBuilder active={tabValue} />
      </TabMenu>
    </FormProvider>
  );
};

export default EventForm;
