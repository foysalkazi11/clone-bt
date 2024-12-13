import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBolt, faTags } from "@fortawesome/pro-solid-svg-icons";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./Collections.module.scss";
import {
  IconDefinition,
  faCheck,
  faChevronLeft,
  faCirclePlus,
  faClose,
  faEllipsisVertical,
  faFloppyDisk,
  faPen,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import { ApolloCache, useLazyQuery, useMutation } from "@apollo/client";
import {
  ADD_OR_REMOVE_ITEMS_ON_GROUPS,
  CREATE_NEW_GROUP,
  DELETE_A_GROUP,
  GET_ALL_GROUPS_FOR_A_SPACE,
  GET_ALL_GROUPS_FOR_A_TENANT,
  UPDATE_A_GROUP,
} from "@graphql/collection.graphql";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import {
  CreateEditGroup,
  GetAllGroupsForASpaceQuery,
  GetAllGroupsForATenantQuery,
  GroupInput,
} from "@type/graphql";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification, {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  useReadSpaceCollection,
  useReadTenantCollection,
  useWriteSpaceCollection,
  useWriteTenantCollection,
} from "./partials/hooks";
import Icon from "@atomic/atoms/Icon/Icon.component";

type TEditableObjectOfCollection = CreateEditGroup & {
  slug?: string;
  isEditCollection?: boolean;
};
type TCollectionData = {
  items?: string[];
  liveFilters?: boolean;
  dynamicFilter?: {
    dynamicFilterClient: string;
    dynamicFilterServer: string;
  };
  slug?: string;
};

export type TShowCollectionData = (data: TCollectionData) => void;

type CollectionsProps = {
  isOpenCollectionPanel?: boolean;
  tenantId?: string;
  spaceId?: string;
  onClosePanel?: () => void;
  selectedEntry?: FilterUser[];
  unSelectedEntry?: FilterUser[];
  updateSingleCollectionItems?: TShowCollectionData;
  dynamicFilterClient?: string;
  dynamicFilterServer?: string;
  showCollectionCheckbox?: boolean;
  activeCollectionSlug?: string;
};

type TCollectionComponentState = "showCollections" | "showCollectionCreateForm";
const Collections = ({
  isOpenCollectionPanel,
  tenantId = "",
  spaceId = "",
  onClosePanel = () => {},
  selectedEntry = [],
  unSelectedEntry = [],
  updateSingleCollectionItems = () => {},
  dynamicFilterClient = "",
  dynamicFilterServer = "",
  showCollectionCheckbox = false,
  activeCollectionSlug = "",
}: CollectionsProps) => {
  const [getAllGroupsForASpace, { data: allCollectionsForSpace }] =
    useLazyQuery(GET_ALL_GROUPS_FOR_A_SPACE);
  const [getAllGroupsForATenant, { data: allCollectionsForTenant }] =
    useLazyQuery(GET_ALL_GROUPS_FOR_A_TENANT);
  const [collectionComponentState, setCollectionComponentState] =
    useState<TCollectionComponentState>("showCollections");
  const [editableObjectOfCollection, setEditableObjectOfCollection] =
    useState<TEditableObjectOfCollection>({});

  const handleOpenCollectionFormForEdit = (
    editableObject: TEditableObjectOfCollection,
  ) => {
    setEditableObjectOfCollection(editableObject);
    setCollectionComponentState("showCollectionCreateForm");
  };

  const handleCloseCollectionFormForEdit = () => {
    setEditableObjectOfCollection({});
    setCollectionComponentState("showCollections");
  };

  const toggleCollectionComponentState = (state: TCollectionComponentState) => {
    setCollectionComponentState(state);
  };

  const toggleCollectionPanel = () => {
    if (collectionComponentState === "showCollectionCreateForm") {
      toggleCollectionComponentState("showCollections");
    } else {
      onClosePanel();
    }
  };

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

  useEffect(() => {
    if (isOpenCollectionPanel) {
      if (spaceId) {
        getAllGroupsForASpace({ variables: { input: { spaceId } } });
      } else {
        getAllGroupsForATenant();
      }
    }
  }, [
    getAllGroupsForASpace,
    getAllGroupsForATenant,
    isOpenCollectionPanel,
    spaceId,
  ]);

  return (
    <div>
      <CollectionHeader
        onClosePanel={toggleCollectionPanel}
        isOpenCollectionForm={
          collectionComponentState === "showCollectionCreateForm"
        }
        onOpenCollectionForm={toggleCollectionComponentState}
      />
      {collectionComponentState === "showCollectionCreateForm" && (
        <CreateCollectionForm
          editableObjectOfCollection={editableObjectOfCollection}
          handleCloseCollectionFormForEdit={handleCloseCollectionFormForEdit}
          dynamicFilterClient={dynamicFilterClient}
          dynamicFilterServer={dynamicFilterServer}
          selectedEntry={selectedEntry}
          tenantId={tenantId}
          spaceId={spaceId}
        />
      )}
      {collectionComponentState === "showCollections" && (
        <CollectionContainer
          allCollection={collections}
          selectedEntry={selectedEntry}
          unSelectedEntry={unSelectedEntry}
          updateSingleCollectionItems={updateSingleCollectionItems}
          handleOpenCollectionFormForEdit={handleOpenCollectionFormForEdit}
          dynamicFilterClient={dynamicFilterClient}
          dynamicFilterServer={dynamicFilterServer}
          showCollectionCheckbox={showCollectionCheckbox}
          activeCollectionSlug={activeCollectionSlug}
          spaceId={spaceId}
        />
      )}
    </div>
  );
};

type FilterHeaderProps = {
  isOpenCollectionForm?: boolean;
  onClosePanel?: () => void;
  onOpenCollectionForm?: (state: TCollectionComponentState) => void;
  title?: string;
  icon?: IconDefinition;
};
export const CollectionHeader = ({
  isOpenCollectionForm = false,
  onClosePanel = () => {},
  onOpenCollectionForm = () => {},
  title = "Collection",
  icon = faTags,
}: FilterHeaderProps) => {
  return (
    <div className={styles.collectionHeaderContainer}>
      <div className={styles.collectionHeaderContainer__header}>
        <div className={styles.collectionHeaderContainer__header__leftSide}>
          <IconButton
            icon={icon}
            variant="fade"
            size={36}
            iconSize={24}
            iconColor="#fe5d1f"
          />
          <p className={styles.collectionHeaderContainer__title}>{title}</p>
        </div>
        {!isOpenCollectionForm && (
          <IconButton
            onClick={() => onOpenCollectionForm("showCollectionCreateForm")}
            icon={faCirclePlus}
            variant="fade"
            size={36}
            iconSize={30}
            iconColor="#707070"
          />
        )}

        <Icon
          className={styles.collectionHeaderContainer__header__rightSide}
          icon={faClose}
          size={16}
          onClick={onClosePanel}
          type="button"
        />
      </div>
    </div>
  );
};

type CollectionContainerProps = {
  allCollection?: GetAllGroupsForATenantQuery["getAllGroupsForATenant"];
  selectedEntry?: FilterUser[];
  unSelectedEntry?: FilterUser[];
  updateSingleCollectionItems?: TShowCollectionData;
  handleOpenCollectionFormForEdit: (
    editableObject: TEditableObjectOfCollection,
  ) => void;
  dynamicFilterClient?: string;
  dynamicFilterServer?: string;
  showCollectionCheckbox?: boolean;
  activeCollectionSlug?: string;
  spaceId?: string;
};

const CollectionContainer = ({
  allCollection = [],
  selectedEntry = [],
  unSelectedEntry = [],
  updateSingleCollectionItems = () => {},
  handleOpenCollectionFormForEdit = () => {},
  dynamicFilterClient = "",
  dynamicFilterServer = "",
  showCollectionCheckbox = false,
  activeCollectionSlug = "",
  spaceId = "",
}: CollectionContainerProps) => {
  const [addOrRemoveItemsOnGroups] = useMutation(ADD_OR_REMOVE_ITEMS_ON_GROUPS);
  const [deleteAGroup] = useMutation(DELETE_A_GROUP);
  const [updateAGroup] = useMutation(UPDATE_A_GROUP);
  const readTenantCollection = useReadTenantCollection();
  const readSpaceCollection = useReadSpaceCollection();
  const writeSpaceCollection = useWriteSpaceCollection();
  const writeTenantCollection = useWriteTenantCollection();

  // const Id = useMemo(() => {
  //   let id: "Tenant" | "Space" = "Tenant" as const;
  //   if (spaceId) {
  //     id = "Space" as const;
  //   }
  //   return id;
  // }, [spaceId]);

  const handleUpdateAGroup = async (
    slug: string,
    dynamicFilter: { dynamicFilterClient: string; dynamicFilterServer: string },
    spaceId: string,
  ) => {
    const tostId = notificationLoading();
    try {
      await updateAGroup({
        variables: {
          input: {
            slug,
            editableObject: {
              dynamicFilter,
            },
          },
        },
        update: (cache, { data }) => {
          if (!data) return;
          if (spaceId) {
            const getAllGroupsForASpace = readSpaceCollection(cache, spaceId);
            const updatedGroups = getAllGroupsForASpace.map((group) => {
              if (group.slug === slug) {
                return {
                  ...group,
                  ...data.updateAGroup,
                };
              }
              return group;
            });
            writeSpaceCollection(
              cache,
              { getAllGroupsForASpace: updatedGroups },
              spaceId,
            );
            notificationUpdate(tostId, "Updated successfully", "success");
            return;
          }
          const getAllGroupsForATenant = readTenantCollection(cache);
          const updatedGroups = getAllGroupsForATenant.map((group) => {
            if (group.slug === slug) {
              return {
                ...group,
                ...data.updateAGroup,
              };
            }
            return group;
          });
          writeTenantCollection(cache, {
            getAllGroupsForATenant: updatedGroups,
          });
        },
      });
      notificationUpdate(tostId, "Updated successfully", "success");
    } catch (error) {
      notificationUpdate(tostId, "Failed to update", "error");
    }
  };

  const handleDeleteAGroup = async (slug: string) => {
    const tostId = notificationLoading("Loading");
    try {
      await deleteAGroup({
        variables: { input: { slug } },
        update: (cache, { data }) => {
          if (!data) return;
          if (spaceId) {
            const getAllGroupsForASpace = readSpaceCollection(cache, spaceId);
            writeSpaceCollection(
              cache,
              {
                getAllGroupsForASpace: getAllGroupsForASpace?.filter(
                  (group) => group.slug !== slug,
                ),
              },
              spaceId,
            );
            notificationUpdate(tostId, "Remove Successfully", "success");
            return;
          }
          const getAllGroupsForATenant = readTenantCollection(cache);
          writeTenantCollection(cache, {
            getAllGroupsForATenant: getAllGroupsForATenant?.filter(
              (group) => group.slug !== slug,
            ),
          });
        },
      });

      notificationUpdate(tostId, "Remove Successfully", "success");
    } catch (error) {
      console.log(error);
      notificationUpdate(tostId, "Failed to remove", "error");
    }
  };

  const handleAddOrRemoveItemsOnGroups = async (
    slug: string,
    addItems: string[],
    removeItems: string[],
  ) => {
    const tostId = notificationLoading();
    try {
      await addOrRemoveItemsOnGroups({
        variables: {
          input: {
            slugs: [slug],
            addItems,
            removeItems,
          },
        },
        update: (cache, { data }) => {
          if (!data) return;
          const findCollection = data.addOrRemoveItemsOnGroups.find(
            (collection) => collection.slug === slug,
          );
          if (spaceId) {
            const getAllGroupsForASpace = readSpaceCollection(cache, spaceId);
            const updateCache = getAllGroupsForASpace.map((collection) =>
              collection.slug === findCollection?.slug
                ? {
                    ...collection,
                    items: findCollection.items,
                    itemCount: findCollection.itemCount,
                  }
                : collection,
            );
            writeSpaceCollection(
              cache,
              {
                getAllGroupsForASpace: updateCache,
              },
              spaceId,
            );
            notificationUpdate(tostId, "Updated successfully");
            return;
          }
          const getAllGroupsForATenant = readTenantCollection(cache);
          const updateCache = getAllGroupsForATenant.map((collection) =>
            collection.slug === findCollection?.slug
              ? {
                  ...collection,
                  items: findCollection.items,
                  itemCount: findCollection.itemCount,
                }
              : collection,
          );
          writeTenantCollection(cache, {
            getAllGroupsForATenant: updateCache,
          });
        },
      });
      notificationUpdate(tostId, "Updated successfully");
    } catch (error) {
      notificationUpdate(tostId, "Failed to Updated", "error");
    }
  };

  const handleUpdateCollectionItems = async (
    slug: string,
    liveFilters: boolean,
    dynamicFilters?: {
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    },
  ) => {
    const selectedEntryIds = selectedEntry.map((entry) => entry._id);
    const unSelectedEntryIds = unSelectedEntry.map((entry) => entry._id);

    if (liveFilters) {
      await handleUpdateAGroup(
        slug,
        {
          dynamicFilterClient,
          dynamicFilterServer,
        },
        spaceId,
      );
      return;
    }

    await handleAddOrRemoveItemsOnGroups(
      slug,
      selectedEntryIds,
      unSelectedEntryIds,
    );
  };

  const handleClickCheckbox = async (
    isChecked: boolean,
    slug: string,
    liveFilters: boolean,
    dynamicFilters?: {
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    },
  ) => {
    const selectedEntryIds = selectedEntry.map((entry) => entry._id);

    if (liveFilters) {
      await handleUpdateAGroup(
        slug,
        {
          dynamicFilterClient,
          dynamicFilterServer,
        },
        spaceId,
      );
      return;
    }

    await handleAddOrRemoveItemsOnGroups(
      slug,
      isChecked ? selectedEntryIds : [],
      !isChecked ? selectedEntryIds : [],
    );
  };
  return (
    <>
      {allCollection.map((group) => {
        return (
          <SingleCollection
            onClickCollection={updateSingleCollectionItems}
            key={group._id}
            {...group}
            showCheckbox={showCollectionCheckbox}
            handleChecked={handleClickCheckbox}
            handleUpdateCollectionItems={handleUpdateCollectionItems}
            handleUpdateAGroup={handleOpenCollectionFormForEdit}
            handleDeleteAGroup={handleDeleteAGroup}
            isCollectionActive={activeCollectionSlug === group?.slug}
          />
        );
      })}
    </>
  );
};

type SingleCollectionProps =
  GetAllGroupsForATenantQuery["getAllGroupsForATenant"][number] & {
    handleChecked?: (
      isChecked: boolean,
      slug: string,
      liveFilters: boolean,
      dynamicFilters: {
        dynamicFilterClient: string;
        dynamicFilterServer: string;
      },
    ) => void;
    handleUpdateCollectionItems?: (
      slug: string,
      liveFilters: boolean,
      dynamicFilters: {
        dynamicFilterClient: string;
        dynamicFilterServer: string;
      },
    ) => void;
    isExpandedByDefault?: boolean;
    showCheckbox?: boolean;
    onClickCollection?: TShowCollectionData;
    handleUpdateAGroup?: (editableObject: TEditableObjectOfCollection) => void;
    handleDeleteAGroup?: (slug: string) => Promise<void>;
    isCollectionActive?: boolean;
    showMoreMenu?: boolean;
    checked?: boolean | undefined;
  };

export const SingleCollection = (props: SingleCollectionProps) => {
  const {
    handleChecked = () => {},
    handleUpdateCollectionItems = () => {},
    isExpandedByDefault = false,
    showCheckbox = false,
    groupName = "",
    items = [],
    liveFilters,
    onClickCollection = () => {},
    handleUpdateAGroup = () => {},
    handleDeleteAGroup = () => {},
    description = "",
    dynamicFilter,
    slug,
    isCollectionActive = false,
    itemCount,
    showMoreMenu = true,
    checked = undefined,
    _id,
  } = props;
  const [isExpand, setIsExpand] = useState(false);

  const dotMenus = useMemo(() => {
    let menu = [
      {
        title: "Edit",
        icon: faPen,
        handler: () =>
          handleUpdateAGroup({
            slug,
            groupName,
            description,
            items,
            liveFilters,
            dynamicFilter,
            isEditCollection: true,
          }),
      },
      {
        title: "Delete",
        icon: faTrash,
        handler: () => handleDeleteAGroup(slug),
      },
    ];
    if (isCollectionActive) {
      menu.push({
        title: "Update",
        icon: faFloppyDisk,
        handler: () =>
          handleUpdateCollectionItems(slug, liveFilters || false, {
            dynamicFilterClient: dynamicFilter?.dynamicFilterClient || "",
            dynamicFilterServer: dynamicFilter?.dynamicFilterServer || "",
          }),
      });
    }

    return menu;
  }, [
    description,
    dynamicFilter,
    groupName,
    handleDeleteAGroup,
    handleUpdateAGroup,
    handleUpdateCollectionItems,
    isCollectionActive,
    items,
    liveFilters,
    slug,
  ]);

  const toggleExpand = () => {
    setIsExpand(!isExpand);
  };

  useEffect(() => {
    if (isExpandedByDefault) {
      setIsExpand(isExpandedByDefault);
    }
  }, [isExpandedByDefault]);
  return (
    <div className={styles.singleCollectionContainer}>
      <div className={styles.singleCollectionContainer__content}>
        <div className={styles.singleCollectionContainer__leftSide}>
          {showCheckbox && (
            <Checkbox
              checked={checked}
              disabled={liveFilters || false}
              onChange={(e) =>
                handleChecked(e.target.checked, slug, liveFilters || false, {
                  dynamicFilterClient: dynamicFilter?.dynamicFilterClient || "",
                  dynamicFilterServer: dynamicFilter?.dynamicFilterServer || "",
                })
              }
            />
          )}
          {!showCheckbox &&
            (isCollectionActive ? (
              <FontAwesomeIcon
                className={styles.singleCollectionContainer__blotIcon}
                icon={faCheck}
              />
            ) : (
              <div className={styles.singleCollectionContainer__blotIcon}></div>
            ))}

          <p
            className={styles.singleCollectionContainer__title}
            onClick={() =>
              onClickCollection({
                items,
                liveFilters: liveFilters || false,
                dynamicFilter: {
                  dynamicFilterClient: dynamicFilter?.dynamicFilterClient || "",
                  dynamicFilterServer: dynamicFilter?.dynamicFilterClient || "",
                },
                slug,
              })
            }
          >
            {groupName}
          </p>
          {liveFilters && (
            <FontAwesomeIcon
              icon={faBolt}
              className={styles.singleCollectionContainer__blotIcon}
            />
          )}
        </div>

        <div className="flex ai-center">
          <p className={styles.singleCollectionContainer__items}>{itemCount}</p>
          {showMoreMenu && (
            <Menu items={dotMenus}>
              <IconButton
                icon={faEllipsisVertical}
                variant="fade"
                size={36}
                iconSize={16}
              />
            </Menu>
          )}
        </div>
      </div>
    </div>
  );
};

const CreateCollectionSchema = z.object({
  name: z.string(),
  description: z.string(),
  liveFilters: z.boolean(),
});
type TCreateCollection = z.infer<typeof CreateCollectionSchema>;
const CreateCollectionDefault: TCreateCollection = {
  name: "",
  description: "",
  liveFilters: false,
};

type CreateCollectionFormProps = {
  tenantId?: string;
  spaceId?: string;
  editableObjectOfCollection?: TEditableObjectOfCollection;
  handleCloseCollectionFormForEdit?: () => void;
  dynamicFilterClient?: string;
  dynamicFilterServer?: string;
  selectedEntry?: FilterUser[];
};

const CreateCollectionForm = ({
  editableObjectOfCollection = {},
  handleCloseCollectionFormForEdit = () => {},
  dynamicFilterClient = "",
  dynamicFilterServer = "",
  selectedEntry = [],
  tenantId = "",
  spaceId = "",
}: CreateCollectionFormProps) => {
  const {
    groupName = "",
    slug = "",
    description = "",
    items = [],
    liveFilters = false,
    dynamicFilter,
    isEditCollection = false,
  } = editableObjectOfCollection;

  const readTenantCollection = useReadTenantCollection();
  const readSpaceCollection = useReadSpaceCollection();
  const writeSpaceCollection = useWriteSpaceCollection();
  const writeTenantCollection = useWriteTenantCollection();

  const selectedEntryIds = selectedEntry.map((entry) => entry._id);

  const [updateAGroup, { loading: collectionUpdateLoading }] =
    useMutation(UPDATE_A_GROUP);

  const handleUpdateAGroup = async (
    slug: string,
    editableObject: CreateEditGroup,
  ) => {
    await updateAGroup({
      variables: { input: { slug, editableObject } },
      update: (cache, { data }) => {
        if (!data) return;
        if (spaceId) {
          const getAllGroupsForASpace = readSpaceCollection(cache, spaceId);
          const updatedGroups = getAllGroupsForASpace.map((group) => {
            if (group.slug === slug) {
              return {
                ...group,
                ...data.updateAGroup,
              };
            }
            return group;
          });
          writeSpaceCollection(
            cache,
            { getAllGroupsForASpace: updatedGroups },
            spaceId,
          );
          return;
        }
        const getAllGroupsForATenant = readTenantCollection(cache);
        const updatedGroups = getAllGroupsForATenant.map((group) => {
          if (group.slug === slug) {
            return {
              ...group,
              ...data.updateAGroup,
            };
          }
          return group;
        });
        writeTenantCollection(cache, { getAllGroupsForATenant: updatedGroups });
      },
    });
  };

  const [createNewGroup, { data, loading }] = useMutation(CREATE_NEW_GROUP, {
    update: (cache, { data }) => {
      if (!data) return;
      if (spaceId) {
        const getAllGroupsForASpace = readSpaceCollection(cache, spaceId);
        writeSpaceCollection(
          cache,
          {
            getAllGroupsForASpace: [
              ...getAllGroupsForASpace,
              data?.createNewGroup,
            ],
          },
          spaceId,
        );
        return;
      }

      const getAllGroupsForATenant = readTenantCollection(cache);
      writeTenantCollection(cache, {
        getAllGroupsForATenant: [
          ...getAllGroupsForATenant,
          data?.createNewGroup,
        ],
      });
    },
  });
  const methods = useForm({
    defaultValues: CreateCollectionDefault,
    resolver: zodResolver(CreateCollectionSchema),
  });

  const onSubmit = async (data: TCreateCollection) => {
    const { name, description, liveFilters } = data;
    try {
      if (isEditCollection) {
        await handleUpdateAGroup(editableObjectOfCollection.slug || "", {
          groupName: name,
          description: description,
          liveFilters: liveFilters,
          items: items,
          dynamicFilter: {
            dynamicFilterClient,
            dynamicFilterServer,
          },
        });
      } else {
        let input: GroupInput = {
          description,
          liveFilters,
          groupName: name,
          dynamicFilter: {
            dynamicFilterClient,
            dynamicFilterServer,
          },
          items: selectedEntryIds,
        };
        if (spaceId) {
          input = {
            ...input,
            spaceId,
          };
        }
        await createNewGroup({
          variables: {
            input,
          },
        });
      }
      handleCloseCollectionFormForEdit();
    } catch (error) {}
  };

  useEffect(() => {
    methods.reset({
      name: groupName || "",
      description: description || "",
      liveFilters: liveFilters || false,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.createCollectionFormContainer}>
      <FormProvider {...methods}>
        <form className="row" onSubmit={methods.handleSubmit(onSubmit)}>
          <fieldset className="col-12">
            <Textfield name="name" label="Name" placeholder={"Name"} />
          </fieldset>
          <fieldset className="col-12">
            <Textarea name="description" label="Description" />
          </fieldset>
          <fieldset
            className={`col-12 ${styles.createCollectionFormContainer__checkbox}`}
          >
            <Checkbox name="liveFilters" label="Live Filters" />
          </fieldset>

          <fieldset className="col-12 mt-20 flex jc-center">
            <Button
              type="submit"
              align="center"
              variant="contained"
              color="secondary"
              width={200}
            >
              {loading || collectionUpdateLoading ? (
                <Spinner />
              ) : (
                `${isEditCollection ? "Update" : "Create"} Collection`
              )}
            </Button>
          </fieldset>
        </form>
      </FormProvider>
    </div>
  );
};

export default Collections;
