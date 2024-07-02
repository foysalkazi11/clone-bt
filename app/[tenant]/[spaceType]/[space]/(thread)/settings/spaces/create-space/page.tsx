"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  CREATE_SPACE,
  EDIT_SPACE,
  GET_SPACE_BY_ID,
} from "@graphql/space.graphql";
import { SpaceType } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faArrowLeft,
  faCircleXmark,
  faPlus,
  faSearch,
} from "@fortawesome/pro-light-svg-icons";
import Chips from "@atomic/molecules/Chips/Chips.component";
import { SPACE_TYPE } from "data/spaces";
import SaveButton from "@atomic/atoms/Button/Save.component";
import { useParams, useRouter } from "next/navigation";
import notification from "@atomic/atoms/Notification.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faGridRound } from "@fortawesome/pro-solid-svg-icons";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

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

const CreateSpace = ({ searchParams, params }: PageProps) => {
  const methods = useForm<TSpace>({
    resolver: zodResolver(spaceSchema),
    defaultValues: spaceDefault,
  });
  const [solutions, setSolutions] = useState(defaultSolutions);

  const spaceId = searchParams?.slug;

  const [updateSpace, { loading: updateSpaceLoading }] =
    useMutation(EDIT_SPACE);

  useQuery(GET_SPACE_BY_ID, {
    variables: { spaceId },
    skip: !spaceId,
    onCompleted: ({ getSpaceById }) => {
      const { name, description, spaceType, meetupSolutions } = getSpaceById;
      methods.reset({
        name,
        spaceType,
        description: (description || "") as string,
      });
      setSolutions({
        meet: meetupSolutions?.meet || false,
        meetings: meetupSolutions?.meetings || false,
        webinars: meetupSolutions?.webinars || false,
        broadCast: meetupSolutions?.broadCast || false,
      });
    },
  });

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
    try {
      if (spaceId) {
        await updateSpace({
          variables: {
            data: {
              editId: spaceId,
              editableObject: {
                ...data,
                meetupSolutions: solutions,
              },
            },
          },
        });
      } else {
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
      }

      notification(
        "success",
        `${spaceId ? "Edited" : "Created"} space successfully`,
      );
    } catch (error) {
      notification("error", `Failed to ${spaceId ? "edit" : "create"} space`);
    }
  };

  const { toSpace } = useNavigation();
  const router = useRouter();
  const spaces = toSpace({
    spaceType: params?.spaceType,
    space: params?.space,
    page: routes.settings.space.spaces,
  });

  return (
    <Fragment>
      <AdminHeader
        onClose={() => router.push(spaces)}
        leftIcon={spaceId ? faArrowLeft : faTimes}
        middleText={`${spaceId ? "Edit" : "Create"} Space`}
        middleIcon={faGridRound}
      />
      <div className={styles.createSpaceContainer}>
        <FormProvider {...methods}>
          <form
            className={styles.spaceform}
            onSubmit={methods.handleSubmit(onSpaceCreate)}
          >
            <HideOnMobile>
              <header className="flex ai-center jc-between mb-30">
                <h1
                  className={styles.spaceform__heading}
                >{`${spaceId ? "Edit" : "Create"} Space`}</h1>
                <SaveButton
                  butText={"Save"}
                  loading={loading || updateSpaceLoading}
                />
              </header>
            </HideOnMobile>
            <div className={styles.spaceContentContainer}>
              <div>
                <h2 className={styles.spaceform__title}>About Space</h2>
                <fieldset className={styles.spaceform__type}>
                  <label>Type: </label>
                  <RadioButton options={SPACE_TYPE} name="spaceType" />
                </fieldset>
                <Textfield name="name" label="Name" className="mb-30" />
                <Textarea
                  name="description"
                  label="Description"
                  className="mb-30"
                />
                <h2 className={styles.spaceform__title}>Meetup Solutions</h2>
                <p className={styles.spaceform__subtitle}>
                  Enable Conferencing Type
                </p>
                <ul className={styles.spaceform__meetups}>
                  {SOLUTIONS.map((solution) => (
                    <li key={solution.id}>
                      <Checkbox
                        className="mr-10"
                        checked={
                          solutions[solution.id as keyof typeof solutions]
                        }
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
            <div className={styles.bottomSaveBtn}>
              <SaveButton
                butText={"Save"}
                loading={loading || updateSpaceLoading}
              />
            </div>
          </form>
        </FormProvider>
      </div>
    </Fragment>
  );
};

const Group = () => {
  return (
    <div>
      <h2 className={styles.spaceform__title}>Assign Groups</h2>
      <p className={styles.spaceform__subtitle}>
        Add participant and space collections
      </p>
      <fieldset className={styles.group}>
        <label className={styles.group__field}>
          <Icon icon={faSearch} className={styles.group__search} size={20} />
          <input
            type="text"
            placeholder="Search"
            className={styles.group__input}
          />
          <button className={styles.group__addBtn}>
            <Icon icon={faPlus} size={16} />
            Add
          </button>
        </label>
        <fieldset className={styles.group__list}>
          <legend>Groups</legend>
          <Chips
            chips={[
              "30 Day Blending Challenge",
              "Workout with Me",
              "Fitness Pal",
              "Glowing Health",
            ]}
          />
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
