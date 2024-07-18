"use client";
import React, { Fragment, useMemo, useState } from "react";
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
import Chips from "@atomic/molecules/Chips/Chips.component";
import { SPACE_TYPE, SPACE_ACCESS } from "data/spaces";
import SaveButton from "@atomic/atoms/Button/Save.component";
import { useParams, useRouter } from "next/navigation";
import notification from "@atomic/atoms/Notification.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faGridRound } from "@fortawesome/pro-solid-svg-icons";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import {
  GET_ALL_GROUPS_FOR_A_SPACE,
  GET_ALL_GROUPS_FOR_A_TENANT,
} from "@graphql/collection.graphql";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import {
  CollectionHeader,
  SingleCollection,
} from "@atomic/molecules/Collections/Collections.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import useDebounce from "hooks/useDebounce";
import Suggestion from "@atomic/organism/Suggestion/Suggestion.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import {
  InviteForm,
  UseData,
} from "@atomic/organism/invite/InviteUser/InviteUser.component";
import { SPACE_USER_TYPE } from "data/users";
import ParticipantList from "./partials/participantList/ParticipantList.component";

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
  isEnabledJoin: false,
};

const defaultSolutions = {
  meet: false,
  meetings: false,
  webinars: false,
  broadCast: false,
};

type TSelectedCollection =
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
      const {
        name,
        description,
        spaceType,
        meetupSolutions,
        spaceAccess,
        isEnabledJoin,
      } = getSpaceById;
      methods.reset({
        name,
        spaceType,
        description: description || "",
        spaceAccess: spaceAccess as SpaceAccessEnum | undefined,
        isEnabledJoin: isEnabledJoin as boolean,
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
    onCompleted: () => {
      router.refresh();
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
                ...data,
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
              ...data,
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
    <Fragment>
      <AdminHeader
        onClose={() => router.push(spaces)}
        leftIcon={spaceId ? faArrowLeft : faTimes}
        middleText={`${spaceId ? "Edit" : "Create"} Space`}
        middleIcon={faGrid2}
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
                  type="submit"
                  // onClick={() => methods.handleSubmit(onSpaceCreate)}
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
              <SaveButton
                type="submit"
                butText={"Save"}
                loading={loading || updateSpaceLoading}
                // onClick={() => methods.handleSubmit(onSpaceCreate)}
              />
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
        <CollectionGroup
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

type CollectionGroupProps = {
  selectedCollections: TSelectedCollection[];
  setSelectedCollections: React.Dispatch<
    React.SetStateAction<TSelectedCollection[]>
  >;
  toggleCollectionPanel?: () => void;
  isOpenCollectionPanel?: boolean;
};
const CollectionGroup = ({
  selectedCollections = [],
  setSelectedCollections = () => {},
  toggleCollectionPanel = () => {},
  isOpenCollectionPanel = false,
}: CollectionGroupProps) => {
  const [showSuggestionBox, setShowSuggestionBox] = React.useState(false);
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );
  const [groupSearch, setGroupSearch] = useState("");
  const debounceValue = useDebounce(groupSearch, 300);
  //  const { data: allCollectionsForSpace,refetch } = useQuery(
  //    GET_ALL_GROUPS_FOR_A_SPACE,
  //    { skip: spaceId ? false : true },
  //  );
  const {
    data: allCollectionsForTenant,
    loading: allCollectionsForTenantLoading,
  } = useQuery(GET_ALL_GROUPS_FOR_A_TENANT);

  // const [getUsersList, { data, loading }] = useLazyQuery(
  //   GET_USERS_FOR_SPACE_INVITE_LIST,
  // );

  // // use list suggestion
  // const suggestions = React.useMemo(
  //   () => data?.getUsersForSpaceInviteList || [],
  //   [data?.getUsersForSpaceInviteList],
  // );

  const collections = useMemo(() => {
    // if (spaceId) {
    //   return allCollectionsForSpace?.getAllGroupsForASpace;
    // }

    return allCollectionsForTenant?.getAllGroupsForATenant || [];
  }, [allCollectionsForTenant?.getAllGroupsForATenant]);

  const filteredCollections = useMemo(() => {
    if (debounceValue)
      return collections.filter((group) =>
        group.groupName?.toLowerCase().includes(debounceValue.toLowerCase()),
      );
    return collections;
  }, [debounceValue, collections]);

  // user list
  const list = React.useCallback((group: TSelectedCollection) => {
    return (
      <div className={styles.userInfo}>
        <p className={styles.userInfo__name}>{group.groupName}</p>
      </div>
    );
  }, []);

  const handleAddSelectedCollection = (collection: TSelectedCollection) => {
    setSelectedCollections((prev) => [...prev, collection]);
  };
  const handleRemoveSelectedCollection = (slug: string) => {
    setSelectedCollections((prev) =>
      prev.filter((collection) => collection.slug !== slug),
    );
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };

  const handleFindCollection = (slug: string) =>
    collections?.find((collection) => collection?.slug === slug);

  const handleChecked = (
    isChecked: boolean,
    slug: string,
    liveFilters?: boolean,
    dynamicFilters?: {
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    },
  ) => {
    if (isChecked) {
      const findCollection = handleFindCollection(slug);
      if (findCollection) {
        handleAddSelectedCollection(findCollection);
      }
    } else {
      handleRemoveSelectedCollection(slug);
    }

    setShowSuggestionBox(false);
  };
  return (
    <>
      <fieldset className={styles.group}>
        <div
          className={styles.suggestionInputContainer__userSearch}
          ref={hideOnClickOutsideRef}
        >
          <Textfield
            onFocus={handleInputFocus}
            // onBlur={handleInputBlur}
            value={groupSearch}
            onChange={(e) => setGroupSearch(e.target.value)}
            label="Search Group"
          />

          <Suggestion
            suggestions={filteredCollections}
            onSuggestionClick={(value) => handleChecked(true, value?.slug)}
            loading={allCollectionsForTenantLoading}
            isShowSuggestions={showSuggestionBox}
          >
            {/* @ts-ignore */}
            {(value) => list(value)}
          </Suggestion>
        </div>
        {/* <label className={styles.group__field}>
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
        </label> */}
        <fieldset className={styles.group__list}>
          <legend>Groups</legend>
          <div className={styles.group__selectedCollectionContainer}>
            {selectedCollections?.map((collection) => (
              <SingleSelectCollection
                key={collection?._id}
                collection={collection}
                onDelete={(collection) =>
                  handleRemoveSelectedCollection(collection?.slug)
                }
              />
            ))}
          </div>
        </fieldset>
      </fieldset>

      <AbsolutePanelPanel
        open={isOpenCollectionPanel}
        onToggle={toggleCollectionPanel}
        onOpen={() => toggleCollectionPanel}
        direction="right"
        always={false}
        icon={faTags}
      >
        <CollectionHeader
          isOpenCollectionForm={true}
          onClosePanel={toggleCollectionPanel}
        />

        {collections?.map((collection) => {
          const isCollectionExist = selectedCollections.find(
            (item) => item?.slug === collection?.slug,
          );
          return (
            <SingleCollection
              {...collection}
              key={collection?._id}
              showMoreMenu={false}
              showCheckbox={true}
              handleChecked={handleChecked}
              checked={!!isCollectionExist}
            />
          );
        })}
      </AbsolutePanelPanel>
    </>
  );
};

type SingleSelectCollectionProps = {
  onDelete: (arg: TSelectedCollection) => void;
  collection: TSelectedCollection;
};

const SingleSelectCollection = ({
  collection,
  onDelete,
}: SingleSelectCollectionProps) => {
  return (
    <div className={styles.selectedCollection} key={collection._id}>
      <p className={styles.selectedCollection__name}>{collection?.groupName}</p>
      <div className={styles.selectedCollection__removeIcon}>
        <IconButton
          onClick={() => onDelete(collection)}
          icon={faTimes}
          size={18}
          variant="outline"
          iconSize={12}
          type="button"
        />
      </div>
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
