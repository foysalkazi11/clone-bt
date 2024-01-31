"use client";
import { useQuery } from "@apollo/client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_ARCHIVE } from "@graphql/archive.graphql";
import React, { Fragment } from "react";
import BlogList from "../../blogs/partials/listing/List.component";

const ArchiveListPage = ({ params: { archiveId } }: { params: { archiveId: string } }) => {
  const { data } = useQuery(GET_ARCHIVE, { variables: { archiveId } });

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title={data?.getASpaceArchiveById.archiveName} />
        <BlogList blogs={data?.getASpaceArchiveById?.spaceBlogs ?? []} />
      </Fragment>
    </SpaceWrapper>
  );
};

export default ArchiveListPage;
