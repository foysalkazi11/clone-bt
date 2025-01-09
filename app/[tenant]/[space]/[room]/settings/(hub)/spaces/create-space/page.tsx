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
import SaveButton from "@atomic/atoms/Button/Save.component";
import { useRouter } from "next/navigation";
import notification from "library/notification";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import { UseData } from "@atomic/organism/invite/InviteUser/InviteUser.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import ParticipantList from "./partials/participantList/ParticipantList.component";
import CollectionList from "./partials/groupList/GroupList.component";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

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

const CreateSpace = ({ searchParams, params }: PageProps) => {
  const router = useRouter();
  const methods = useForm<TSpace>({
    resolver: zodResolver(spaceSchema),
    defaultValues: spaceDefault,
  });
  const [selectedCollections, setSelectedCollections] = useState<
    TSelectedCollection[]
  >([]);
  const [selectedUser, setSelectedUser] = React.useState<UseData[]>([]);
  const handleRemoveSelectUser = (value: UseData) => {
    setSelectedUser((pre) => pre.filter((item) => item.email !== value.email));
  };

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
    const groupIds: CreateNewSpace["groupIds"] = selectedCollections.map(
      (group) => group?._id,
    );
    const userIds: CreateNewSpace["userIds"] = selectedUser.map((user) => ({
      email: user?.email,
      message: user?.message,
      role: user?.role as RoleType,
      userId: user?._id,
    }));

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
                // groupIds,
                // userIds,
              },
            },
          },
        });
      } else {
        await createSpace({
          variables: {
            data: {
              name: data?.name,
              description: data?.description,
              spaceType: data.spaceType,
              meetupSolutions: solutions,
              groupIds,
              userIds,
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
      }

      notification(
        "success",
        `${spaceId ? "Edited" : "Created"} space successfully`,
      );
      setSelectedUser([]);
      setSelectedCollections([]);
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
    <Fragment
    // headerProps={{
    //   onClose: () => router.push(spaces),
    //   leftIcon: spaceId ? faArrowLeft : faTimes,
    //   middleText:`${spaceId ? "Update" : "Create"} Space`,
    //   middleIcon:faGrid2,
    // }}
    >
      <AdminHeader
        onClose={() => router.push(spaces)}
        leftIcon={spaceId ? faArrowLeft : faTimes}
        middleText={`${spaceId ? "Update" : "Create"} Space`}
        middleIcon={faGrid2}
      />
      <div className={styles.createSpaceContainer}>
        <FormProvider {...methods}>
          <form
            className={styles.spaceform}
            onSubmit={methods.handleSubmit(onSpaceCreate)}
          >
            {/* <HideOnMobile>
              <header className="flex ai-center jc-between mb-30">
                <h1
                  className={styles.spaceform__heading}
                >{`${spaceId ? "Edit" : "Create"} Space`}</h1>
                <SaveButton
                  type="submit"
                  // onClick={() => methods.handleSubmit(onSpaceCreate)}
                  butText={"Save"}
                  loading={loading || updateSpaceLoading}
                />
              </header>
            </HideOnMobile> */}
            <div className={styles.spaceContentContainer}>
              <div>
                <h2 className={styles.spaceform__title}>About Space</h2>
                <fieldset className={styles.spaceform__type}>
                  <label>Type: </label>
                  <RadioButton
                    selected={methods.watch("spaceType")}
                    options={SPACE_TYPE}
                    name="spaceType"
                  />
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
              <div>
                <div>
                  <h2 className={styles.spaceform__title}>Access</h2>
                  <fieldset className={styles.spaceform__type}>
                    <label>Visibility: </label>
                    <RadioButton
                      options={SPACE_ACCESS}
                      name="spaceAccess"
                      selected={methods.watch("spaceAccess")}
                    />
                  </fieldset>
                </div>
                <Group
                  selectedCollections={selectedCollections}
                  setSelectedCollections={setSelectedCollections}
                  selectedUser={selectedUser}
                  setSelectedUser={setSelectedUser}
                  handleRemoveSelectUser={handleRemoveSelectUser}
                  spaceId={spaceId}
                />

                <fieldset className={styles.participant__field}>
                  <label>Enable adding Members from space</label>
                  <Togglebutton
                    name="isEnabledJoin"
                    checked={methods.watch("isEnabledJoin")}
                  />
                </fieldset>
              </div>
            </div>
            <div className={styles.bottomSaveBtn}>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                butSize="lg"
                // loading={loading || updateSpaceLoading}
                // onClick={() => methods.handleSubmit(onSpaceCreate)}
              >
                {" "}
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
    </Fragment>
  );
};

type GroupProps = {
  selectedCollections: TSelectedCollection[];
  setSelectedCollections: React.Dispatch<
    React.SetStateAction<TSelectedCollection[]>
  >;
  selectedUser: UseData[];
  setSelectedUser: React.Dispatch<React.SetStateAction<UseData[]>>;
  handleRemoveSelectUser?: (value: UseData) => void;
  spaceId?: string;
};

const Group = ({
  selectedCollections,
  setSelectedCollections,
  selectedUser,
  setSelectedUser,
  handleRemoveSelectUser = () => {},
}: GroupProps) => {
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] =
    useState<boolean>(false);
  const [isOpenParticipantListPanel, setIsOpenParticipantListPanel] =
    useState<boolean>(false);
  const [toggler, setToggler] = React.useState(true);

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };
  // toggle collection panel
  const toggleParticipantListPanel = () => {
    setIsOpenParticipantListPanel(!isOpenParticipantListPanel);
  };

  return (
    <div>
      <div className={styles.spaceform__heading}>
        <div>
          <h2 className={styles.spaceform__title}>Assign Groups</h2>
          <p className={styles.spaceform__subtitle}>
            Add participant and space collections
          </p>
        </div>
        <div className="flex ai-center gap-10">
          {/* <Togglebutton
            checked={isShowCollection}
            onChange={(e) => setIsShowCollection(e.target.checked)}
          /> */}
          <IconButton
            type="button"
            icon={toggler ? faTags : faUsers}
            // color="primary"
            variant="outline"
            onClick={
              toggler ? toggleCollectionPanel : toggleParticipantListPanel
            }
          />
        </div>
      </div>
      <div className={styles.togglerContainer}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Groups"
          rightToggleHeading="Participants"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
      </div>

      {toggler ? (
        <CollectionList
          toggleCollectionPanel={toggleCollectionPanel}
          selectedCollections={selectedCollections}
          setSelectedCollections={setSelectedCollections}
          isOpenCollectionPanel={isOpenCollectionPanel}
        />
      ) : (
        <>
          <ParticipantList
            // handleInviteSubmit={handleInviteSubmit}
            // role={role}
            // inviteSubmittedLoading={inviteSubmittedLoading}
            // messageBoxPlacement={messageBoxPlacement}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            handleRemoveSelectUser={handleRemoveSelectUser}
            toggleParticipantListPanel={toggleParticipantListPanel}
            isOpenParticipantListPanel={isOpenParticipantListPanel}
          />
        </>
      )}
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
    id: "broadCast",
    title: "Broadcast",
    description: "A single high quality stream broadcast to large audience",
  },
];

export default CreateSpace;
