"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import ContentList from "@atomic/templates/contents/ContentList.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GET_ARCHIVE, GET_ARCHIVE_CONTENTS } from "@graphql/archive.graphql";
import { GET_CONTENTS } from "@graphql/files.graphql";
import { useRoom } from "context/Room.context";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";

const ArchiveListPage = ({
  params: { archiveId, space },
}: {
  params: Params & { archiveId: string };
}) => {
  const { slug: roomId } = useRoom();

  const { data: archive } = useQuery(GET_ARCHIVE, { variables: { archiveId } });
  const router = useRouter();

  const { data, loading, fetchMore } = useQuery(GET_ARCHIVE_CONTENTS, {
    variables: {
      input: {
        limit: 10,
        archiveId,
        page: 1,
      },
    },
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.getAllMediaDataByArchiveId.nextToken !== "";
    if (data.getAllMediaDataByArchiveId && hasMoreData) {
      fetchMore({
        variables: {
          input: {
            nextToken: data.getAllMediaDataByArchiveId.nextToken,
          },
        },
      });
    }
  };

  const observer = useIntersectionObserver(onFetchMore);

  console.log(archive);
  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title={archive?.getASpaceArchiveById.archiveName}>
          <IconButton
            variant="outline"
            icon={faPlus}
            onClick={() => router.push(`${archiveId}/upload`)}
          />
        </Actionbar>
        <div className="ml-20 mr-20 mt-20 mb-20">
          <ContentList
            loading={loading}
            contents={data?.getAllMediaDataByArchiveId.mediaData ?? []}
            observer={observer}
          />
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ArchiveListPage;
