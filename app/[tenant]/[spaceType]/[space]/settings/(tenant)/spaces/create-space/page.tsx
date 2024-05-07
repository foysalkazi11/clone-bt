"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSave } from "@fortawesome/pro-regular-svg-icons";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { useMutation } from "@apollo/client";
import { CREATE_SPACE } from "@graphql/space.graphql";
import { SpaceType } from "@type/graphql";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus, faSearch } from "@fortawesome/pro-light-svg-icons";
import Chips from "@atomic/molecules/Chips/Chips.component";
import { SPACE_TYPE } from "data/spaces";
import SaveButton from "@atomic/atoms/Button/Save.component";

const spaceSchema = z.object({
  name: z.string(),
  description: z.string(),
  spaceType: z.nativeEnum(SpaceType),
});
type TSpace = z.infer<typeof spaceSchema>;
const spaceDefault: TSpace = {
  name: "",
  description: "",
  spaceType: SpaceType.Community,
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

  const [solutions, setSolutions] = useState(defaultSolutions);

  const [createSpace, { loading }] = useMutation(CREATE_SPACE, {
    update(cache, { data }) {
      if (!data) return;
      const cacheId = cache.identify(data.createNewSpace);
      if (!cacheId) return;

      cache.modify({
        fields: {
          getMySpaces: (prevSpaces = [], { toReference }) => {
            return [...prevSpaces, toReference(cacheId)];
          },
        },
      });
    },
  });

  const onSpaceCreate: SubmitHandler<TSpace> = async (data) => {
    await createSpace({
      variables: {
        data: {
          ...data,
          meetupSolutions: solutions,
        },
      },
      optimisticResponse: {
        createNewSpace: {
          _id: "TEMP_SPACE",
          name: data.name,
          slug: "blending-workspace",
          spaceImage: null,
          isEnabledJoin: true,
          isPublishedToDiscovery: true,
          spaceType: data.spaceType,
          __typename: "Space",
        },
      },
    });
  };

  return (
    <AdminWrapper padding="5rem 40rem 10rem 5rem">
      <FormProvider {...methods}>
        <form className={styles.spaceform} onSubmit={methods.handleSubmit(onSpaceCreate)}>
          <header className="flex ai-center jc-between mb-30">
            <h1 className={styles.spaceform__heading}>Create Space</h1>
            <SaveButton loading={loading} />
          </header>
          <div className="row">
            <div className="col-6">
              <h2 className={styles.spaceform__title}>About Space</h2>
              <fieldset className={styles.spaceform__type}>
                <label>Type: </label>
                <RadioButton options={SPACE_TYPE} name="spaceType" />
              </fieldset>
              <Textfield name="name" label="Name" className="mb-30" />
              <Textarea name="description" label="Description" className="mb-30" />
              <h2 className={styles.spaceform__title}>Meetup Solutions</h2>
              <p className={styles.spaceform__subtitle}>Enable Conferencing Type</p>
              <ul className={styles.spaceform__meetups}>
                {SOLUTIONS.map((solution) => (
                  <li key={solution.id}>
                    <Checkbox
                      className="mr-10"
                      checked={solutions[solution.id as keyof typeof solutions]}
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
            <Group />
          </div>
        </form>
      </FormProvider>
    </AdminWrapper>
  );
};

const Group = () => {
  return (
    <div className="col-6" style={{ paddingLeft: 50 }}>
      <h2 className={styles.spaceform__title}>Assign Groups</h2>
      <p className={styles.spaceform__subtitle}>Add participant and space collections</p>
      <fieldset className={styles.group}>
        <label className={styles.group__field}>
          <Icon icon={faSearch} className={styles.group__search} size={20} />
          <input type="text" placeholder="Search" className={styles.group__input} />
          <button className={styles.group__addBtn}>
            <Icon icon={faPlus} size={16} />
            Add
          </button>
        </label>
        <fieldset className={styles.group__list}>
          <legend>Groups</legend>
          <Chips chips={["30 Day Blending Challenge", "Workout with Me", "Fitness Pal", "Glowing Health"]} />
        </fieldset>
      </fieldset>
    </div>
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
