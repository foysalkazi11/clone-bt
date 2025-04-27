import Icon from "@atomic/atoms/Icon/Icon.component";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import { TStory } from "@atomic/pages/toolbox/tasks/types";
import {
  faInfoCircle,
  faCommentLines,
  faEllipsisV,
} from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React from "react";
import routes from "routes";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
interface StoryBoardProps {
  stories: TStory[];
  loading: boolean;
  total: number;
  onInfiniteScroll: () => void;
}
const StoryBoard = (props: StoryBoardProps) => {
  const { stories, loading, total, onInfiniteScroll } = props;
  const onFetchMore = () => {
    if (loading || !stories) return;
    // Skipping if the stories are empty list or the length is less than the total
    const hasMoreData = stories.length !== 0 && stories.length < total;
    if (hasMoreData) {
      onInfiniteScroll();
    }
  };
  const observer = useIntersectionObserver(onFetchMore);
  return (
    <ul className="grid grid-cols-3 gap-4">
      {stories.map((story, index) => (
        <li
          key={story._id}
          className="border border-bg p-4 rounded-md"
          ref={index + 1 === stories.length ? observer : null}
        >
          <Story {...story} />
        </li>
      ))}
    </ul>
  );
};

export default StoryBoard;

const Story = (props: TStory) => {
  const { name, story, storyType, vision, id, _id } = props;
  const type = STORY_TYPE[storyType];
  const searchParams = useSearchParams();
  const navigation = useNavigation();
  return (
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
  );
};
