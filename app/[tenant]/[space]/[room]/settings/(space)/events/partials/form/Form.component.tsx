import { useMutation } from "@apollo/client";
import React, { useState } from "react";

import { TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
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
  //THIS TABMENU WILL HAVE PROBLEM BECAUSE OF VALUE CAPITALIZATION
  const [tabValue, setTabValue] = useState("about");

  const methods = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: eventDefault,
  });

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
        <IconButton
          variant="outline"
          icon={faSave}
          className="mr-2"
          onClick={methods.handleSubmit(onCreateEvent)}
        />
        <IconButton variant="outline" icon={faTimes} onClick={hideForm} />
      </Actionbar>
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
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
