"use client";
import ArchiveList from "@atomic/pages/archive";

const ArchiveListPage = () => {
  return (
    <ArchiveList
      contentListContainerClassName="grid grid-cols-2 2xl:grid-cols-3 gap-4 p-4"
      contentFrom="pageContent"
    />
  );
};

export default ArchiveListPage;
