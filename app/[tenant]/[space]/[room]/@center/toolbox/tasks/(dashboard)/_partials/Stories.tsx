import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import {
  faCommentLines,
  faEllipsisV,
  faInfoCircle,
} from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_STORY } from "@graphql/tasks.graphql";
import { GetStoriesQuery } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { Fragment, useState } from "react";
import routes from "routes";

const Stories = () => {
  const params = useParams<Params>();
  const [page, setPage] = useState(1);
  const { data } = useQuery(GET_ALL_STORY, {
    variables: {
      getAllStoriesInput2: {
        space: params.space,
        limit: 100,
      },
    },
  });
  return (
    <Fragment>
      <p className="my-4">{data?.getAllStories.total || 0} Results</p>
      <ul className="grid grid-cols-3 gap-4">
        {data?.getAllStories.stories.map((story) => (
          <Story key={story._id} {...story} />
        ))}
      </ul>
    </Fragment>
  );
};

const Story = (props: GetStoriesQuery["getAllStories"]["stories"][number]) => {
  const { name, story, storyType, vision, id, _id } = props;
  const type = STORY_TYPE[storyType];
  const searchParams = useSearchParams();
  const navigation = useNavigation();
  return (
    <li className="border border-bg p-4 rounded-md">
      <Link
        href={navigation.toSpace({
          page: routes.library.tasks,
          extension: ["story", storyType.toLowerCase()],
          queryParams: {
            type: searchParams.get("type") || "tasks",
            storyId: _id,
          },
        })}
        className="h-32 flex flex-col"
      >
        <h4 className="text-sm text-black">{name}</h4>
        <p className="text-xs text-fg-light my-2 line-clamp-4 h-16">
          {vision || story}
        </p>
        <footer className="flex items-center">
          <span className="flex items-center gap-2 grow text-xs text-black">
            <Icon icon={type.icon} color={type.color} size={20} />
            {id}
          </span>
          <Icon icon={faInfoCircle} className="mr-2" />
          <Icon icon={faCommentLines} className="mr-2" />
          <Icon icon={faEllipsisV} />
        </footer>
      </Link>
    </li>
  );
};

export default Stories;
