import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import ToggleButton from "@atomic/ui/button/Toggle.component";
import {
  faCommentLines,
  faEllipsisV,
  faInfoCircle,
  faLineColumns,
  faSquareKanban,
} from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_STORY } from "@graphql/tasks.graphql";
import { GetStoriesQuery } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { Fragment, useState } from "react";
import routes from "routes";
import StoryBoard from "./_board";
import StoryList from "./_list";

const Stories = () => {
  const params = useParams<Params>();
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("board");
  const { data } = useQuery(GET_ALL_STORY, {
    variables: {
      getAllStoriesInput2: {
        space: params.space,
        limit: 6,
      },
    },
  });
  return (
    <Fragment>
      <header className="flex items-center gap-8 my-4">
        <p>{data?.getAllStories.total || 0} Results</p>
        <ToggleButton
          size={24}
          activeOption={viewMode}
          onChange={setViewMode}
          options={[
            {
              icon: <Icon icon={faSquareKanban} color="primary" size={18} />,
              label: "Board",
              value: "board",
            },
            {
              icon: <Icon icon={faLineColumns} color="primary" size={18} />,
              label: "List",
              value: "list",
            },
          ]}
        />
      </header>
      {viewMode === "board" ? (
        <StoryBoard stories={data?.getAllStories.stories || []} />
      ) : (
        <StoryList
          stories={data?.getAllStories.stories || []}
          total={data?.getAllStories.total || 0}
        />
      )}
    </Fragment>
  );
};

export default Stories;
