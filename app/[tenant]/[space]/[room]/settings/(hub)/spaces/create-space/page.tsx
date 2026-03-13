"use client";
import React, { Fragment, use, useState } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  CREATE_SPACE,
  EDIT_SPACE,
  GET_MY_SPACE_LIST,
  GET_SPACE_BY_ID,
} from "@graphql/space.graphql";
import {
  CreateNewSpace,
  GetAllGroupsForATenantQuery,
  InviteType,
  RoleType,
  SpaceAccessEnum,
  SpaceType,
} from "@type/graphql";
import {
  faArrowLeft,
  faGrid2,
  faTags,
  faTimes,
  faUsers,
} from "@fortawesome/pro-light-svg-icons";
import { SPACE_TYPE, SPACE_ACCESS } from "data/spaces";
import SaveButton from "@atomic/ui/button/default/Save.component";
import { useRouter } from "next/navigation";
import notification from "library/notification";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import { UseData } from "@atomic/organism/invite/InviteUser/InviteUser.component";
import Button from "@atomic/ui/button/default/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import ParticipantList from "./partials/participantList/ParticipantList.component";
import CollectionList from "./partials/groupList/GroupList.component";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { User } from "../../../participants/members/partials/invite/InvitePanel";
import { SPACE_USER_TYPE } from "data/users";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-solid-svg-icons";

const spaceSchema = z.object({
  name: z.string().trim().min(1, { message: "Required" }),
  description: z.string().trim().min(1, { message: "Required" }),
  spaceType: z.nativeEnum(SpaceType),
  spaceAccess: z.nativeEnum(SpaceAccessEnum),
  isEnabledJoin: z.boolean(),
});
type TSpace = z.infer<typeof spaceSchema>;
const spaceDefault: TSpace = {
  name: "",
  description: "",
  spaceType: SpaceType.Community,
  spaceAccess: SpaceAccessEnum.Public,
  isEnabledJoin: true,
};

const defaultSolutions = {
  meet: false,
  meetings: true,
  webinars: false,
  broadCast: false,
};

export type TSelectedCollection =
  GetAllGroupsForATenantQuery["getAllGroupsForATenant"][number];

const CreateSpace = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const router = useRouter();
  const methods = useForm<TSpace>({
    resolver: zodResolver(spaceSchema),
    defaultValues: spaceDefault,
  });
  const [show, setShow] = useState(false);
  const [spaceSlug, setSpaceSlug] = useState("");
  const [selectedUsers, setSelectedUsers] = React.useState<User[]>([]);
  const [solutions, setSolutions] = useState(defaultSolutions);
  const spaceId = searchParams?.slug;

  const [updateSpace, { loading: updateSpaceLoading }] = useMutation(
    EDIT_SPACE,
    {
      onCompleted: () => {
        router.refresh();
      },
    },
  );

  useQuery(GET_SPACE_BY_ID, {
    variables: { spaceId },
    skip: !spaceId,
    onCompleted: ({ getSpaceById }) => {
      const { name, description, spaceType, hubSettingInfo, meetupSolutions } =
        getSpaceById;
      const spaceAccess = hubSettingInfo?.settings?.spaceAccess;
      methods.reset({
        name,
        spaceType,
        description: description || "",
        spaceAccess: spaceAccess as SpaceAccessEnum | undefined,
        isEnabledJoin: spaceAccess === SpaceAccessEnum.Public,
      });
      setSolutions({
        meet: meetupSolutions?.meet as boolean,
        meetings: meetupSolutions?.meetings as boolean,
        webinars: meetupSolutions?.webinars as boolean,
        broadCast: meetupSolutions?.broadCast as boolean,
      });
    },
  });

  const [createSpace, { loading }] = useMutation(CREATE_SPACE, {
    update: (cache, { data }) => {
      cache.updateQuery(
        {
          query: GET_MY_SPACE_LIST,
        },
        (prevSpaces) => {
          if (!prevSpaces || !data) return prevSpaces;

          return {
            getMySpaces: [...prevSpaces?.getMySpaces, data?.createNewSpace],
          };
        },
      );
    },
  });

  const onSpaceCreate: SubmitHandler<TSpace> = async (data) => {
    // const userIds: CreateNewSpace["userIds"] = selectedUser.map((user) => ({
    //   email: user?.email,
    //   message: user?.message,
    //   role: user?.role as RoleType,
    //   userId: user?._id,
    // }));

    try {
      if (spaceId) {
        await updateSpace({
          variables: {
            data: {
              editId: spaceId,
              editableObject: {
                name: data?.name,
                description: data?.description,
                spaceType: data.spaceType,
                meetupSolutions: solutions,
                //spaceAccess: data.spaceAccess,
                // groupIds,
                // userIds,
              },
            },
          },
        });
      } else {
        const response = await createSpace({
          variables: {
            data: {
              name: data?.name,
              description: data?.description,
              spaceType: data.spaceType,
              meetupSolutions: solutions,
              userIds: selectedUsers.map((user) => ({
                role: user.role!,
                email: user.email!,
                message: "",
                userId: user._id,
              })),
              spaceAccess: data.spaceAccess,
            },
          },
          optimisticResponse: {
            createNewSpace: {
              _id: "TEMP_SPACE",
              name: data.name,
              slug: "blending-workspace",
              image: null,
              spaceType: data.spaceType,
              __typename: "Space",
            },
          },
        });
        setShow(true);
        setSpaceSlug(response.data?.createNewSpace.slug || "");
      }

      notification(
        "success",
        `${spaceId ? "Edited" : "Created"} space successfully`,
      );
      setSelectedUsers([]);
    } catch (error) {
      notification("error", `Failed to ${spaceId ? "edit" : "create"} space`);
    }
  };

  const { toSpace } = useNavigation();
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
        middleText={`${spaceId ? "Update" : "Create"} Space`}
        middleIcon={faGrid2}
      />
      <div className="settings">
        <div className="settings__container">
          <FormProvider {...methods}>
            <form
              className="mt-4 ml-2"
              onSubmit={methods.handleSubmit(onSpaceCreate)}
            >
              <div className={styles.spaceContentContainer}>
                <fieldset className={styles.spaceform__type}>
                  <label>Type: </label>
                  <RadioButton
                    selected={methods.watch("spaceType")}
                    options={SPACE_TYPE}
                    name="spaceType"
                  />
                </fieldset>
                <fieldset className={styles.spaceform__type}>
                  <label>Visibility: </label>
                  <RadioButton
                    options={SPACE_ACCESS}
                    name="spaceAccess"
                    selected={methods.watch("spaceAccess")}
                  />
                </fieldset>
                <Textfield name="name" label="Name" className="mb-5" />
                <Textarea
                  name="description"
                  label="Description"
                  className="mb-5"
                />
                <h2 className={styles.spaceform__title}>Meetup Solutions</h2>
                <p className="text-sm mb-4">Enable Conferencing Type</p>
                <ul className={styles.spaceform__meetups}>
                  {SOLUTIONS.map((solution) => (
                    <li key={solution.id}>
                      <Checkbox
                        className="mr-2"
                        checked={
                          solutions[solution.id as keyof typeof solutions]
                        }
                        name={solution.id}
                        onChange={(e) =>
                          setSolutions((prev) => ({
                            ...prev,
                            [e.target.name]: e.target.checked,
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
              <div className={styles.bottomSaveBtn}>
                <Button
                  type="submit"
                  variant="contained"
                  color="secondary"
                  butSize="lg"
                >
                  {loading || updateSpaceLoading ? (
                    <Spinner />
                  ) : spaceId ? (
                    "Update Space"
                  ) : (
                    "Create Space"
                  )}
                </Button>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </Fragment>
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
    id: "broadCast",
    title: "Broadcast",
    description: "A single high quality stream broadcast to large audience",
  },
];

export default CreateSpace;
