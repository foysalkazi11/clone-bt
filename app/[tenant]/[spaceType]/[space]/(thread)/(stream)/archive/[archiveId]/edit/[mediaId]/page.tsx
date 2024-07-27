"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import MediaDetailsHeader from "../../partials/header/MediaDetailsHeader.component";
import styles from "./page.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import FileUpload from "@atomic/organism/Upload/FileUpload/FileUpload.component";
import Button from "@atomic/atoms/Button/Button.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import MediaDetails from "./partials/details/MediaDetails.component";

const ContentEdit = ({ params, searchParams }: PageProps) => {
  const router = useRouter();
  const { archiveId, mediaId } = params;
  const { toSpace } = useNavigation();
  const { media, thumbnail, icon, userName, userImage, data, loading } =
    useGetAMediaData();
  const [toggleTab, setToggleTab] = React.useState(true);
  return (
    <div>
      <Actionbar title="Edit Info">
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId, "details", mediaId] })}`,
            )
          }
        />
      </Actionbar>
      <MediaDetailsHeader
        icon={icon}
        thumbnail={thumbnail}
        name={media?.name || ""}
        userImage={userImage || ""}
        userName={userName || ""}
      />
      <div className={styles.mediaEditContainer}>
        <ToggleCard
          noRoute
          toggler={toggleTab}
          setTogglerFunc={setToggleTab}
          leftToggleHeading="Details"
          rightToggleHeading="Options"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
        <MediaDetails />
      </div>
    </div>
  );
};

export default ContentEdit;
