import { useMutation } from "@apollo/client";
import { format } from "date-fns";
import React, { Fragment, useReducer, useState } from "react";

import { TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import { CREATE_SPACE_EVENT } from "@graphql/event.graphql";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSave } from "@fortawesome/pro-light-svg-icons";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import { eventState, eventReducer } from "./Form.reducer";
import About from "./about/About.component";
import { z } from "zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Tickets from "./tickets/Ticket.component";

const eventSchema = z.object({
  name: z.string().max(5),
  description: z.string().min(1),
  duration: z.coerce.number().min(1),
  createdAtStringType: z.date(),
  tickets: z.array(
    z.object({
      name: z.string().max(5),
      price: z.coerce.number().min(1),
      quantity: z.coerce.number().min(1),
    }),
  ),
});
type TEvent = z.infer<typeof eventSchema>;

const eventDefault: TEvent = {
  name: "",
  description: "",
  duration: 0,
  createdAtStringType: new Date(),
  tickets: [],
};

const EventForm = ({ hideForm }: any) => {
  const [state, dispatch] = useReducer(eventReducer, eventState);
  const [tabValue, setTabValue] = useState("about");

  const methods = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: eventDefault,
  });

  console.log(methods.formState.errors);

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
        {/* <Test active={tabValue} /> */}
        {/* <FormBuilder active={tabValue} dispatch={dispatch} forms={state.forms} /> */}
      </TabMenu>
    </FormProvider>
  );
};

export default EventForm;
