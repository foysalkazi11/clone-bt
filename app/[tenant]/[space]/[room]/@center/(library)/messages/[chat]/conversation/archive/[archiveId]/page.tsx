"use client";
import ArchiveList from "@atomic/pages/archive";
import { faClose } from "@fortawesome/pro-light-svg-icons";

const ArchiveListPage = (props: AppPageProps) => {
  return (
    <ArchiveList
      {...props}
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
