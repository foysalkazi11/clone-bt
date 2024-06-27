"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GET_ARCHIVE } from "@graphql/archive.graphql";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";

const ArchiveListPage = ({
  params: { archiveId },
}: {
  params: { archiveId: string };
}) => {
  const { data } = useQuery(GET_ARCHIVE, { variables: { archiveId } });
  const router = useRouter();

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title={data?.getASpaceArchiveById.archiveName}>
          <IconButton
            variant="outline"
            icon={faPlus}
            onClick={() => router.push(`${archiveId}/upload`)}
          />
        </Actionbar>
        {/* <BlogList /> */}
      </Fragment>
    </SpaceWrapper>
  );
};

export default ArchiveListPage;
