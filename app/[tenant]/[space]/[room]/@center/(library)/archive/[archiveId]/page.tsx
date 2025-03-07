"use client";
import ArchiveList from "@atomic/pages/archive";
import { faClose } from "@fortawesome/pro-light-svg-icons";

const ArchiveListPage = (props: PageProps) => {
  return (
    <ArchiveList
      {...props}
      contentFrom="archive"
      backIconProps={{
        icon: faClose,
        variant: "gray",
      }}
    />
  );
};

export default ArchiveListPage;
