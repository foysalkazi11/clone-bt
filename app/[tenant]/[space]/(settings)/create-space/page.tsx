"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Button from "@atomic/atoms/Button/Button.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import Chips from "@atomic/molecules/Chips/Chips.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import FaciliatorForm from "./partials/FaciliatorForm.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSave } from "@fortawesome/pro-regular-svg-icons";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { SPACE_TYPE } from "data/Space";

type IMember = { id: string; email: string };

const spaceSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TSpace = z.infer<typeof spaceSchema>;
const spaceDefault: TSpace = {
  name: "",
  description: "",
};

const defaultSolutions = {
  meet: false,
  meetings: false,
  webinars: false,
  broadCast: false,
};

const CreateSpace = () => {
  const methods = useForm<TSpace>({
    resolver: zodResolver(spaceSchema),
    defaultValues: spaceDefault,
  });

  const [open, setOpen] = useState(false);
  const [faciliators, setFaciliators] = useState<IMember[]>([]);
  const [solutions, setSolutions] = useState(defaultSolutions);

  const onFaciliatorAdd = (members) => {
    setFaciliators(members);
  };

  return (
    <main className={styles.spaceform}>
      <header className="flex ai-center jc-between">
        <h1 className={styles.spaceform__heading}>Create Space</h1>
        <IconButton icon={faSave} variant="secondary" />
      </header>
      <FormProvider {...methods}>
        <div className="row">
          <div className="col-6">
            <h2 className={styles.spaceform__title}>About Space</h2>
            <RadioButton options={Object.keys(SPACE_TYPE)} name="visibility" className="mt-30 mb-30" />
            <Textfield name="name" label="Name" className="mb-30" />
            <Textarea name="description" label="Description" className="mb-30" />
            <div className="flex ai-center jc-between">
              <header>
                <h2 className={styles.spaceform__title}>Space Organizers</h2>
                <p className={styles.spaceform__subtitle}>Invite users to setup and manage spaces</p>
              </header>
              <Button color="tertiary" onClick={() => setOpen(true)}>
                <Icon icon={faPlus} className="mr-10" />
                Invite
              </Button>
            </div>
            <div className={styles.spaceform__organizers}>
              <Chips chips={faciliators.map((user) => user?.email)} />
            </div>
          </div>
          <div className="col-1"></div>
          <div className="col-5">
            <h2 className={styles.spaceform__title}>Meetup Solutions</h2>
            <p className={styles.spaceform__subtitle}>Enable Conferencing Type</p>
            <ul className={styles.spaceform__meetups}>
              {SOLUTIONS.map((solution) => (
                <li key={solution.id}>
                  <Checkbox
                    className="mr-10"
                    checked={solutions[solution.id]}
                    onChange={(e) =>
                      setSolutions((prev) => ({
                        ...prev,
                        [solution.id]: e.target.checked,
                      }))
                    }
                  />
                  <div>
                    <h6>{solution.title}</h6>
                    <p>{solution.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FormProvider>
      <FaciliatorForm open={open} setOpen={setOpen} onFaciliatorAdd={onFaciliatorAdd} />
    </main>
  );
};

const SOLUTIONS = [
  { id: "meet", title: "Meet", description: "Meet one on one" },
  {
    id: "meetings",
    title: "Meetings",
    description: "Group of presentation capable participants",
  },
  {
    id: "webinars",
    title: "Webinars",
    description: "Small group of host presenting to a large audience",
  },
  {
    id: "broadcast",
    title: "Broadcast",
    description: "A single high quality stream broadcast to large audience",
  },
];

export default CreateSpace;
