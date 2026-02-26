import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import GoogleDrive from "@atomic/templates/googleDriveCenter/page";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import styles from "./AppsView.module.scss";
import NotionEmbed from "@atomic/templates/notionCenter/page";

type AppsViewProps = {
  pageProps: AppPageProps;
  pathName: string;
};
const AppsView = ({ pageProps, pathName }: AppsViewProps) => {
  //   const modal = useModal();

  const isGoogleDrive = pathName.includes("/apps/google-drive");
  const isNotion = pathName.includes("apps/notion");
  // console.log({ isNotion, isGoogleDrive });

  //   useEffect(() => {
  //     if (isGoogleDrive || isNotion) {
  //       modal.onShow(null);
  //     }
  //   }, [isGoogleDrive, isNotion, modal]);
  if (!isGoogleDrive) {
    return null;
  }
  return (
    <div
      className={styles.viewer}
      //   show={modal?.show}
      //   hideModal={modal?.onHide}
      //   overlay={false}
    >
      {/* {isNotion && <NotionEmbed {...pageProps} />} */}
      {isGoogleDrive && <GoogleDrive {...pageProps} />}
    </div>
  );
};

export default AppsView;
