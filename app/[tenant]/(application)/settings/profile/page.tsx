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
import { SPACE_TYPE } from "data/Space";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";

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

  const [createSpace] = useMutation(CREATE_SPACE, {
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
          members: [],
          spaceImage: null,
          isEnabledJoin: true,
          isPublishedToDiscovery: true,
          __typename: "Space",
        },
      },
    });
  };

  return (
    <AdminWrapper>
      <FormProvider {...methods}>
        <form className={styles.spaceform} onSubmit={methods.handleSubmit(onSpaceCreate)}>
          <header className="flex ai-center jc-between">
            <h1 className={styles.spaceform__heading}>Profile Settings</h1>
            <IconButton icon={faSave} variant="secondary" type="submit" />
          </header>
          <div className="row">
            <div className="col-6">
              <h2 className={styles.spaceform__title}>Details</h2>
              <Textfield name="name" label="Community Name" className="mb-30" />
              <Textarea name="description" label="Description" className="mb-30" />
              <Textfield name="name" label="Reply to Email" className="mb-30" />
            </div>
            <div className="col-6">
              <h2 className={styles.spaceform__title}>Branding</h2>
              <div className="row">
                <div className="col-6">
                  <ColorPicker />
                </div>
                <div className="col-6">
                  <Textfield name="name" label="Community Name" className="mb-30" />
                </div>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </AdminWrapper>
  );
};

const ColorPicker = () => {
  const [picker, setPicker] = useState("#000");
  return (
    <fieldset className={styles.color}>
      <label htmlFor="color">
        <input id="color" name="name" type="color" />
      </label>
      <span>{picker}</span>
    </fieldset>
  );
};

export default CreateSpace;
