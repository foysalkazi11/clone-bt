"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import FileUpload, {
  TFileInfo,
} from "@atomic/organism/Upload/FileUpload/FileUpload.component";
import useCreateNewMediaData from "hooks/api/useCreateNewMediaData";
import { LinkTypeEnum, NewMediaDataInput } from "@type/graphql";
import LinkUpload, {
  TLinkInfo,
} from "@atomic/organism/Upload/LinkUpload/LinkUpload.component";

const ArchiveListPage = ({ params: { archiveId } }: PageProps) => {
  //   const { data } = useQuery(GET_ARCHIVE, { variables: { archiveId } });
  const [toggler, setToggler] = React.useState(true);
  const router = useRouter();
  const { toSpace } = useNavigation();
  const addToNewMediaData = useCreateNewMediaData();
  const [uploadedFiles, setUploadedFiles] = React.useState<TFileInfo[]>([]);
  const [linkInfo, setLinkInfo] = React.useState<TLinkInfo[]>([]);

  // link upload to backend
  const onLinkUploadToBacked = async (linkInfos: TLinkInfo[]) => {
    const links: NewMediaDataInput["links"] = linkInfos?.map((link) => {
      const { __typename, isUpdatedBackend, platform, title, _id, ...rest } =
        link;
      return {
        ...rest,
        name: title,
        linkType: LinkTypeEnum.Link,
        thumbnail: rest.image || "",
        url: rest.link || "",
        platform: {
          name: platform?.name,
          favicon: platform?.favicon,
        },
      };
    });

    try {
      await addToNewMediaData({ archiveId, links });
      return;
    } catch (error) {
      console.log(error);
    }
  };

  // file upload to backend
  const onFileUploadToBacked = async (mediaFiles: TFileInfo[]) => {
    const files: NewMediaDataInput["files"] = [];
    const images: NewMediaDataInput["images"] = [];

    mediaFiles.forEach((singleFile) => {
      const {
        file,
        url,
        hash,
        thumbnail,
        downloadPath: downloadUrl,
        id,
      } = singleFile;
      if (file.type.startsWith("image")) {
        images.push({
          imageHash: hash,
          url,
          name: file.name,
          // _id: id,
        });
      } else {
        files.push({
          type: file.type,
          name: file.name,
          thumbnail,
          url,
          downloadUrl,
          // _id: id,
        });
      }
    });
    try {
      await addToNewMediaData({ archiveId, files, images });
      return;
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Add Content">
          <IconButton
            variant="outline"
            icon={faTimes}
            onClick={() =>
              router.push(`${toSpace({ page: "archive" })}/${archiveId}`)
            }
          />
        </Actionbar>
        <div className={styles.addContentContainer__toggle}>
          <ToggleCard
            noRoute
            toggler={toggler}
            setTogglerFunc={setToggler}
            leftToggleHeading="Files"
            rightToggleHeading="Links"
            headingStyle={{
              padding: "15px 5px",
            }}
          />
        </div>
        <div className={styles.addContentContainer__content}>
          {toggler ? (
            <FileUpload
              imageUploadFolder={archiveId}
              onFileUploadToBacked={onFileUploadToBacked}
              uploadedFiles={uploadedFiles}
              setUploadedFiles={setUploadedFiles}
            />
          ) : (
            <LinkUpload
              onLinkUploadToBacked={onLinkUploadToBacked}
              linkInfo={linkInfo}
              setLinkInfo={setLinkInfo}
            />
          )}
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ArchiveListPage;
