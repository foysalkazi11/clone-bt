"use client";
import ArchiveList from "@atomic/pages/archive";
import { faClose } from "@fortawesome/pro-light-svg-icons";

const ArchiveListPage = () => {
  return (
    <ArchiveList
      contentFrom="archive"
      backIconProps={{
        icon: faClose,
        variant: "outline",
        iconColor: undefined,
      }}
    />
  );
};

export default ArchiveListPage;
