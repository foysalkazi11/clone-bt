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
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus, faSearch } from "@fortawesome/pro-light-svg-icons";
import Chips from "@atomic/molecules/Chips/Chips.component";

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
          _id: "REPLY_SPACE^^SPACE^^1709883883709^^000000204e2f089c849a7964^^1709883899193^^000000204e2f089c849a7966",
          space: "educational-group",
          content:
            '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"cc"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
          createdAt: "1709883899193",
          senderProfile: {
            _id: "65ac7e596192856279e252a4",
            displayName: "Wahid Hoque",
            image:
              "https://dakuaid34b.execute-api.us-east-1.amazonaws.com/prod/img/blending/WhatsApp_Image_2023-12-22_at_1.05.09_AM(1).jpeg.webp",
            __typename: "UserProfile",
          },
          images: [],
          parentId: "SPACE^^1709883883709^^000000204e2f089c849a7964",
          isPinned: null,
          totalReplies: 0,
          link: {
            title: "Understanding useImperativeHandle: A Powerful Hook for React Development",
            image: "https://miro.medium.com/v2/resize:fit:850/1*HjNyw6cVqxqz5RDFafK2mA.jpeg",
            description:
              "The useImperativeHandle hook in React allows a child component to expose certain functions or properties to its parent component, giving…",
            platform: {
              name: "",
              favicon: "https://miro.medium.com/v2/1*m-R_BkNf1Qjr1YbyOIJY2w.png",
              __typename: "Platform",
            },
            __typename: "UrlMetaData",
          },
          siblingMessage: null,
          __typename: "Message",
          replies: [],
        },
      },
    });
  };

  return (
    <AdminWrapper padding="5rem 40rem 10rem 5rem">
      <FormProvider {...methods}>
        <form className={styles.spaceform} onSubmit={methods.handleSubmit(onSpaceCreate)}>
          <header className="flex ai-center jc-between">
            <h1 className={styles.spaceform__heading}>Create Space</h1>
            <IconButton icon={faSave} variant="secondary" type="submit" />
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
