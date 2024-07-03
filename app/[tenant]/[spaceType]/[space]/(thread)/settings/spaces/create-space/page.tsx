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
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  CREATE_SPACE,
  EDIT_SPACE,
  GET_SPACE_BY_ID,
} from "@graphql/space.graphql";
import { GetAllGroupsForATenantQuery, SpaceType } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faArrowLeft,
  faCircleXmark,
  faPlus,
  faSearch,
  faTags,
  faTimes,
} from "@fortawesome/pro-light-svg-icons";
import Chips from "@atomic/molecules/Chips/Chips.component";
import { SPACE_TYPE, SPACE_VISIBILITY } from "data/spaces";
import SaveButton from "@atomic/atoms/Button/Save.component";
import { useParams, useRouter } from "next/navigation";
import notification from "@atomic/atoms/Notification.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import {
  faGear,
  faGrid,
  faGrid2,
  faUserGear,
} from "@fortawesome/pro-solid-svg-icons";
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

const spaceSchema = z.object({
  name: z.string().trim().min(1, { message: "Required" }),
  description: z.string().trim().min(1, { message: "Required" }),
  spaceType: z.nativeEnum(SpaceType),
  spaceVisibility: z.string(),
});
type TSpace = z.infer<typeof spaceSchema>;
const spaceDefault: TSpace = {
  name: "",
  description: "",
  spaceType: SpaceType.Community,
  spaceVisibility: "OPEN",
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
  const [selectedCollections, setSelectedCollections] = useState<
    TSelectedCollection[]
  >([]);

  const typeWatch = methods.watch("spaceType");
  const visibilityWatch = methods.watch("spaceVisibility");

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
    const groupIds = selectedCollections.map((group) => group?._id);
    try {
      if (spaceId) {
        await updateSpace({
          variables: {
            data: {
              editId: spaceId,
              editableObject: {
                name: data.name,
                description: data.description,
                spaceType: data.spaceType,
                meetupSolutions: solutions,
              },
            },
          },
        });
      } else {
        await createSpace({
          variables: {
            data: {
              name: data.name,
              description: data.description,
              spaceType: data.spaceType,
              meetupSolutions: solutions,
              groupIds,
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
        leftIcon={spaceId ? faArrowLeft : faCircleXmark}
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
                    selected={typeWatch}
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
              <div>
                <div>
                  <h2 className={styles.spaceform__title}>Access</h2>
                  <fieldset className={styles.spaceform__type}>
                    <label>Visibility: </label>
                    <RadioButton
                      options={SPACE_VISIBILITY}
                      name="spaceVisibility"
                      selected={visibilityWatch}
                    />
                  </fieldset>
                </div>
                <Group
                  selectedCollections={selectedCollections}
                  setSelectedCollections={setSelectedCollections}
                  spaceId={spaceId}
                />
              </div>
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

type TSelectedCollection =
  GetAllGroupsForATenantQuery["getAllGroupsForATenant"][number];
type GroupProps = {
  selectedCollections: TSelectedCollection[];
  setSelectedCollections: React.Dispatch<
    React.SetStateAction<TSelectedCollection[]>
  >;
  spaceId: string;
};
const Group = ({
  selectedCollections = [],
  setSelectedCollections = () => {},
  spaceId = "",
}: GroupProps) => {
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] =
    useState<boolean>(false);
  const { data: allCollectionsForSpace } = useQuery(
    GET_ALL_GROUPS_FOR_A_SPACE,
    { skip: spaceId ? false : true },
  );
  const { data: allCollectionsForTenant } = useQuery(
    GET_ALL_GROUPS_FOR_A_TENANT,
    { skip: spaceId ? true : false },
  );

  const collections = useMemo(() => {
    if (spaceId) {
      return allCollectionsForSpace?.getAllGroupsForASpace;
    }
    return allCollectionsForTenant?.getAllGroupsForATenant;
  }, [
    allCollectionsForSpace?.getAllGroupsForASpace,
    allCollectionsForTenant?.getAllGroupsForATenant,
    spaceId,
  ]);

  const handleAddSelectedCollection = (collection: TSelectedCollection) => {
    setSelectedCollections((prev) => [...prev, collection]);
  };
  const handleRemoveSelectedCollection = (slug: string) => {
    setSelectedCollections((prev) =>
      prev.filter((collection) => collection.slug !== slug),
    );
  };

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };

  const handleFindCollection = (slug: string) =>
    collections?.find((collection) => collection?.slug === slug);

  const handleChecked = (
    isChecked: boolean,
    slug: string,
    liveFilters: boolean,
    dynamicFilters: {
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
        <button
          type="button"
          onClick={toggleCollectionPanel}
          className={styles.spaceform__addBtn}
        >
          <Icon icon={faPlus} size={16} />
          Add
        </button>
      </div>

      <fieldset className={styles.group}>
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
          {/* <Chips
            chips={[
              "30 Day Blending Challenge",
              "Workout with Me",
              "Fitness Pal",
              "Glowing Health",
            ]}
          /> */}
        </fieldset>
      </fieldset>

      <AbsolutePanelPanel
        open={isOpenCollectionPanel}
        onToggle={toggleCollectionPanel}
        onOpen={() => setIsOpenCollectionPanel(true)}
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
    </div>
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
    id: "broadcast",
    title: "Broadcast",
    description: "A single high quality stream broadcast to large audience",
  },
];

export default CreateSpace;
