import React from "react";
import styles from "./MediaOptions.module.scss";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { SPACE_ACCESS } from "data/spaces";
import { useFormContext } from "react-hook-form";
import Group, {
  TSelectedCollection,
} from "@atomic/organism/Group/Group.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { useParams } from "next/navigation";

const MediaOptionsForEdit = () => {
  const [selectedCollections, setSelectedCollections] = React.useState<
    TSelectedCollection[]
  >([]);
  const params = useParams();
  const { media } = useGetAMediaData(params?.mediaId as string);
  const formContext = useFormContext();

  React.useEffect(() => {
    if (media?.groupIds) {
      setSelectedCollections(media?.groupIds as TSelectedCollection[]);
    }
  }, [media?.groupIds]);

  React.useEffect(() => {
    const groupIds = selectedCollections?.map((group) => group?._id);
    formContext.setValue("groupIds", groupIds);
  }, [selectedCollections, formContext]);

  return (
    <div className={styles.mediaOptionsEditContainer}>
      <div>
        <h4 className={styles.mediaOptionsEditContainer__title}>Access</h4>
        <fieldset className={styles.mediaOptionsEditContainer__access}>
          <label>Visibility: </label>
          <RadioButton
            options={SPACE_ACCESS}
            name="access"
            selected={formContext.watch("access")}
          />
        </fieldset>
      </div>
      <div>
        <h4 className={styles.mediaOptionsEditContainer__title}>
          Assign Groups
        </h4>
        <p className={styles.mediaOptionsEditContainer__subTitle}>
          Enable conferencing types
        </p>
        <Group
          selectedCollections={selectedCollections}
          setSelectedCollections={setSelectedCollections}
        />
      </div>
      <div>
        <h4 className={styles.mediaOptionsEditContainer__title}>Pricing</h4>
        <div className={styles.mediaOptionsEditContainer__pricingContainer}>
          <Textfield label="Cost" type="number" name="pricing.cost" />
          <Textfield label="Discount" type="number" name="pricing.discount" />
        </div>
      </div>
    </div>
  );
};

export default MediaOptionsForEdit;
