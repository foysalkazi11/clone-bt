"use client";
import { useMutation, useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import ContentList from "@atomic/templates/contents/ContentList.component";
import { faEllipsisV, faPlus } from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SHELF,
  GET_ARCHIVE,
  GET_ARCHIVE_CONTENTS,
} from "@graphql/archive.graphql";
import { GET_CONTENTS } from "@graphql/files.graphql";
import { useRoom } from "context/Room.context";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";

const ArchiveListPage = (props: { params: Params & { archiveId: string } }) => {
  const { archiveId, space } = props.params;
  const router = useRouter();

  const { data: archive } = useQuery(GET_ARCHIVE, { variables: { archiveId } });
  const { data, loading, fetchMore } = useQuery(GET_ARCHIVE_CONTENTS, {
    variables: {
      input: {
        limit: 10,
        archiveId,
        nextToken: "",
      },
    },
  });
  const [deleteShelf] = useMutation(DELETE_SHELF);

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

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title={archive?.getASpaceArchiveById.archiveName}>
          <div className="flex">
            <Options
              variant="outline"
              icon={faEllipsisV}
              className="mr-10"
              onDelete={() =>
                deleteShelf({
                  variables: {
                    input: {
                      archiveId,
                      spaceId,
                    },
                  },
                })
              }
            />
            <IconButton
              variant="outline"
              icon={faPlus}
              onClick={() => router.push(`${archiveId}/upload`)}
            />
          </div>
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
