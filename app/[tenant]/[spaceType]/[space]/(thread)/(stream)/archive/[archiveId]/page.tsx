"use client";
import { useMutation, useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ContentList from "@atomic/templates/contents/ContentList.component";
import { faEllipsisV, faPlus } from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SHELF,
  GET_ARCHIVE,
  GET_ARCHIVE_CONTENTS,
} from "@graphql/shelf.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment, useState } from "react";
import useNavigation from "hooks/useNavigation";
import ShelfForm from "@atomic/organism/Shelf/ShelfForm.organism";
import routes from "routes";

const ArchiveListPage = (props: { params: Params & { archiveId: string } }) => {
  const { archiveId, space } = props.params;
  const router = useRouter();
  const { toSpace } = useNavigation();

  const [isEdit, setIsEdit] = useState(false);

  const { data: shelfdata } = useQuery(GET_ARCHIVE, {
    variables: { archiveId },
  });
  const { data, loading, fetchMore } = useQuery(GET_ARCHIVE_CONTENTS, {
    variables: {
      input: {
        limit: 10,
        archiveId,
        nextToken: "",
      },
    },
    fetchPolicy: "cache-and-network",
  });

  const shelf = shelfdata?.getASpaceArchiveById || null;

  const [deleteShelf] = useMutation(DELETE_SHELF, {
    update: (cache) => {
      cache.evict({ id: `${shelf?.__typename}:${archiveId}` });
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

  return (
    <Fragment>
      <Actionbar
        title={shelf?.archiveName}
        onCustomBack={isEdit ? () => setIsEdit(false) : null}
      >
        <div className="flex">
          <IconButton
            className="mr-10"
            variant="outline"
            icon={faPlus}
            onClick={() => router.push(`${archiveId}/upload`)}
          />
          <Options
            variant="outline"
            icon={faEllipsisV}
            size={32}
            onEdit={() => setIsEdit(!isEdit)}
            onDelete={async () => {
              await deleteShelf({
                variables: {
                  input: {
                    archiveId,
                  },
                },
              });
              router.push(
                toSpace({
                  page: routes.library.meetups,
                }),
              );
            }}
          />
        </div>
      </Actionbar>
      <div
        style={{ display: isEdit ? "none" : "block" }}
        className="ml-20 mr-20 mt-20 mb-20"
      >
        <ContentList
          loading={loading}
          contents={data?.getAllMediaDataByArchiveId.mediaData ?? []}
          observer={observer}
        />
      </div>
      {isEdit && (
        <div className="ml-40 mr-40">
          <ShelfForm
            isEdit
            spaceId={space}
            shelf={{
              id: archiveId,
              name: shelf?.archiveName ?? "",
              description: shelf?.description ?? "",
              isPrivate: false,
            }}
            onSuccess={() => setIsEdit(false)}
          />
        </div>
      )}
    </Fragment>
  );
};

export default ArchiveListPage;
