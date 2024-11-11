"use client";
import { useMutation, useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ContentList from "@atomic/templates/contents/ContentList.component";
import {
  faChevronDown,
  faEllipsisV,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SHELF,
  GET_ARCHIVE,
  GET_SHELF_CONTENT,
} from "@graphql/shelf.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment, useState } from "react";
import useNavigation from "hooks/useNavigation";
import ShelfForm from "@atomic/organism/Shelf/ShelfForm.organism";
import routes from "routes";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import styles from "./page.module.scss";
import useDebounce from "hooks/useDebounce";
import useFilterContent from "hooks/api/useFilterContent";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import ArchiveList from "@atomic/pages/archive";

const ArchiveListPage = (props: { params: Params & { archiveId: string } }) => {
  const { archiveId, space } = props.params;
  const router = useRouter();
  const { toSpace } = useNavigation();

  const [isEdit, setIsEdit] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const query = useDebounce(searchTerm, 500);

  const { data: shelfdata } = useQuery(GET_ARCHIVE, {
    variables: { archiveId },
  });

  const variables = React.useMemo(
    () => ({
      limit: 10,
      archiveId,
      mediaType: mediaFilterCriteria.mediaType,
      searchTerm: query,
      sortBy: mediaFilterCriteria.sortBy,
      nextToken: null,
      userId: mediaFilterCriteria.userId,
      fileType: mediaFilterCriteria.fileType,
      tags: mediaFilterCriteria.tags.length ? mediaFilterCriteria.tags : null,
    }),
    [mediaFilterCriteria, query, archiveId],
  );

  const { data, loading, fetchMore } = useQuery(GET_SHELF_CONTENT, {
    variables,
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
          nextToken: data.getAllMediaDataByArchiveId.nextToken,
        },
      });
    }
  };

  const observer = useIntersectionObserver(onFetchMore);

  return <ArchiveList {...props} />;
};

export default ArchiveListPage;
