"use client";
import ArchiveList from "@atomic/pages/archive";

const ArchiveListPage = (props: PageProps) => {
  return <ArchiveList {...props} contentFrom="pageContent" viewFrom="meetup" />;
};

export default ArchiveListPage;
