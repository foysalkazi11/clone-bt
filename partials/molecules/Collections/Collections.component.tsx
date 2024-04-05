import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBolt, faTags } from "@fortawesome/pro-solid-svg-icons";
import React, { useEffect, useState } from "react";
import styles from "./Collections.module.scss";
import { faChevronLeft, faCirclePlus, faClose } from "@fortawesome/pro-light-svg-icons";
import { useLazyQuery, useMutation } from "@apollo/client";
import { CREATE_NEW_GROUP, GET_ALL_GROUPS_FOR_A_TENANT } from "@graphql/collection.graphql";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { Group } from "next/dist/shared/lib/router/utils/route-regex";
import { GetAllGroupsForATenantQuery } from "@type/graphql";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

type CollectionsProps = {
  isOpenCollectionPanel?: boolean;
  tenant?: string;
  onClosePanel?: () => void;
};

type TCollectionComponentState = "showCollections" | "showCollectionCreateForm";
const Collections = ({ isOpenCollectionPanel, tenant, onClosePanel = () => {} }: CollectionsProps) => {
  const [getAllGroupsForATenant, { data: allCollectionsForTenant }] = useLazyQuery(GET_ALL_GROUPS_FOR_A_TENANT);
  const [collectionComponentState, setCollectionComponentState] =
    useState<TCollectionComponentState>("showCollections");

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

  useEffect(() => {
    if (isOpenCollectionPanel) {
      getAllGroupsForATenant();
    }
  }, [getAllGroupsForATenant, isOpenCollectionPanel]);

  return (
    <div>
      <CollectionHeader
        onClosePanel={toggleCollectionPanel}
        isOpenCollectionForm={collectionComponentState === "showCollectionCreateForm"}
        onOpenCollectionForm={toggleCollectionComponentState}
      />
      {collectionComponentState === "showCollectionCreateForm" && <CreateCollectionForm />}
      {collectionComponentState === "showCollections" &&
        allCollectionsForTenant?.getAllGroupsForATenant.map((group) => {
          const { _id, items } = group;
          return <SingleCollection key={group._id} {...group} />;
        })}
    </div>
  );
};

type FilterHeaderProps = {
  isOpenCollectionForm?: boolean;
  onClosePanel?: () => void;
  onOpenCollectionForm?: (state: TCollectionComponentState) => void;
};
const CollectionHeader = ({
  isOpenCollectionForm = false,
  onClosePanel = () => {},
  onOpenCollectionForm = () => {},
}: FilterHeaderProps) => {
  return (
    <div className={styles.collectionHeaderContainer}>
      <div className={styles.collectionHeaderContainer__header}>
        <div className={styles.collectionHeaderContainer__header__leftSide}>
          <IconButton icon={faTags} variant="fade" size={36} iconSize={24} iconColor="#fe5d1f" />
          <p className={styles.collectionHeaderContainer__title}>Collection</p>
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

        <IconButton
          className={styles.collectionHeaderContainer__header__rightSide}
          icon={faClose}
          variant="fade"
          size={26}
          iconSize={16}
          onClick={onClosePanel}
        />
      </div>
    </div>
  );
};

type SingleCollectionProps = GetAllGroupsForATenantQuery["getAllGroupsForATenant"][number] & {
  checked?: boolean;
  isExpandedByDefault?: boolean;
  showCheckbox?: boolean;
};

const SingleCollection = (props: SingleCollectionProps) => {
  const {
    checked = false,
    isExpandedByDefault = false,
    showCheckbox = false,
    groupName = "",
    items = [],
    liveFilters,
  } = props;
  const [isExpand, setIsExpand] = useState(false);

  const toggleExpand = () => {
    setIsExpand(!isExpand);
  };

  useEffect(() => {
    if (isExpandedByDefault) {
      setIsExpand(isExpandedByDefault);
    }
  }, [isExpandedByDefault]);
  return (
    <div>
      <div className={styles.singleCollectionContainer}>
        <div className={styles.singleCollectionContainer__content}>
          <div className={styles.singleCollectionContainer__leftSide}>
            {showCheckbox && <Checkbox />}

            <p className={styles.singleCollectionContainer__title}>{groupName}</p>
            {liveFilters && <FontAwesomeIcon icon={faBolt} className={styles.singleCollectionContainer__blotIcon} />}
          </div>

          <p className={styles.singleCollectionContainer__items}>{items.length || ""}</p>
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
  liveFilters?: boolean;
  name?: string;
  description?: string;
  tenant?: string;
};

const CreateCollectionForm = ({
  name = "",
  description = "",
  liveFilters = false,
  tenant = "",
}: CreateCollectionFormProps) => {
  const [createNewGroup, { data, loading }] = useMutation(CREATE_NEW_GROUP);
  const methods = useForm({
    defaultValues: CreateCollectionDefault,
    resolver: zodResolver(CreateCollectionSchema),
  });

  const onSubmit = async (data: TCreateCollection) => {};

  useEffect(() => {
    methods.reset({
      name: name,
      description: description,
      liveFilters: liveFilters,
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
          <fieldset className={`col-12 ${styles.createCollectionFormContainer__checkbox}`}>
            <Checkbox name="liveFilters" label="Live Filters" />
          </fieldset>

          <fieldset className="col-12 mt-20 flex jc-center">
            <Button type="submit" align="center" variant="contained" color="secondary" width={200}>
              {loading ? <Spinner /> : "Create Collection"}
            </Button>
          </fieldset>
        </form>
      </FormProvider>
    </div>
  );
};

export default Collections;
