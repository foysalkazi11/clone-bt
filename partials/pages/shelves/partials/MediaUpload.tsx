"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import FileUpload, {
  TFileInfo,
} from "@atomic/organism/Upload/FileUpload/FileUpload.component";
import useCreateNewMediaData from "hooks/api/useCreateNewMediaData";
import {
  ArchiveTypeEnum,
  LinkTypeEnum,
  MediaFileInput,
  MediaTypeEnum,
  NewMediaDataInput,
} from "@type/graphql";
import LinkUpload, {
  LinkPreview,
  TLinkInfo,
} from "@atomic/organism/Upload/LinkUpload/LinkUpload.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_ARCHIVE } from "@graphql/shelf.graphql";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import MediaPreviewAfterUpload from "./MediaPreviewAfterUpload";
import { FileSummeryProps } from "@atomic/organism/Upload/FileUpload/FileUpload.component";

interface MediaUploadProps {
  shelfId: string;
  onClose: () => void;
}
const MediaUpload = (props: MediaUploadProps) => {
  const { shelfId, onClose } = props;
  const [toggler, setToggler] = React.useState(true);
  const addToNewMediaData = useCreateNewMediaData();
  const [uploadedFiles, setUploadedFiles] = React.useState<TFileInfo[]>([]);
  const [linkInfo, setLinkInfo] = React.useState<TLinkInfo[]>([]);

  const { data: shelfdata } = useQuery(GET_ARCHIVE, {
    variables: { archiveId: shelfId },
  });

  const onLinkUploadToBacked = async (linkInfos: TLinkInfo[]) => {
    const links: NewMediaDataInput["files"] = linkInfos?.map((linkInfo) => {
      const {
        __typename,
        isUpdatedBackend,
        platform,
        title,
        _id,
        url,
        link,
        canEmbed,
        ...rest
      } = linkInfo;

      const file: MediaFileInput = {
        ...rest,
        name: title,
        linkType: LinkTypeEnum.Link,
        // thumbnail: rest.image || "",
        url: link || "",
        mediaType: MediaTypeEnum.Link,
        platform: {
          name: platform?.name,
          favicon: platform?.favicon,
        },
        linkMetaData: {
          canonicalUrl: url || link || "",
          platform: {
            favicon: platform?.favicon,
            name: platform?.name,
          },
          canEmbed,
        },
      };
      return file;
    });

    try {
      const response = await addToNewMediaData({
        archiveId: shelfId,
        files: links,
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  };

  // file upload to backend
  const onFileUploadToBacked = async (mediaFiles: TFileInfo[]) => {
    const files: NewMediaDataInput["files"] = [];
    const images: NewMediaDataInput["files"] = [];

    mediaFiles.forEach((singleFile) => {
      const {
        file,
        url,
        hash,
        thumbnail,
        downloadPath: downloadUrl,
        id,
        size,
        duration,
      } = singleFile;

      let item: MediaFileInput = {
        imageHash: hash,
        url,
        name: file.name,
        mediaType: MediaTypeEnum.Image, // for start with default
        image: thumbnail || url,
        downloadUrl,
        type: file.type,
        size: size?.toString(),
      };

      if (file.type.startsWith("image")) {
        // it already exists
        // logic for avoiding overwriting
      } else if (file.type.startsWith("audio")) {
        item = {
          ...item,
          mediaType: MediaTypeEnum.Audio,
          audioMetaData: {
            duration: duration?.toString(),
          },
        };
      } else if (file.type.startsWith("video")) {
        item = {
          ...item,
          mediaType: MediaTypeEnum.Video,
          videoMetaData: {
            duration: duration?.toString(),
          },
        };
      } else {
        item = {
          ...item,
          mediaType: MediaTypeEnum.File,
        };
      }

      files.push(item);
    });

    try {
      const response = await addToNewMediaData({ archiveId: shelfId, files });
      return response;
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Add Content" onCustomBack={onClose}>
          <div className="flex items-center w-full">
            <Icon
              className="mr-2"
              color="primary"
              icon={
                shelfdata?.getASpaceArchiveById.archiveInfo.archiveType ===
                ArchiveTypeEnum.NoFlow
                  ? faFolders
                  : shelfdata?.getASpaceArchiveById.isSourceVersion
                    ? faSourceShelf
                    : faSharedShelf
              }
              size={20}
            />
            <h4 className="grow">
              {shelfdata?.getASpaceArchiveById.archiveInfo.archiveName}
            </h4>
          </div>
        </Actionbar>
        <div className="px-5">
          {/* <ToggleCard
            noRoute
            toggler={toggler}
            setTogglerFunc={setToggler}
            leftToggleHeading="Files"
            rightToggleHeading="Links"
            headingStyle={{
              padding: "15px 5px",
            }}
          /> */}
        </div>
        <div className="py-8 px-6 flex flex-col gap-8 w-full h-[calc(100vh-var(--header)*2)] overflow-auto scrollbar scrollbar-1">
          <LinkUpload
            linkInfo={linkInfo}
            setLinkInfo={setLinkInfo}
            onLinkUploadToBacked={onLinkUploadToBacked}
            showMediaUpdateActionBtns={true}
          />
          <FileUpload
            imageUploadFolder={shelfId}
            onFileUploadToBacked={onFileUploadToBacked}
            uploadedFiles={uploadedFiles}
            setUploadedFiles={setUploadedFiles}
            showMediaUpdateActionBtns={true}
          />
          <MediaPreviewAfterUpload
            filesProps={{
              imageUploadFolder: shelfId,
              onFileUploadToBacked,
              uploadedFiles,
              setUploadedFiles,
            }}
            linksProps={{
              linkInfo,
              setLinkInfo,
              onLinkUploadToBacked,
            }}
          />
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default MediaUpload;
