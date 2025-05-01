import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faGear,
  faLineColumns,
  faPenToSquare,
  faSquareKanban,
} from "@fortawesome/pro-solid-svg-icons";
import {
  BlogTypeEnum,
  GetAllUsersQuery,
  SmartCollectionEnum,
} from "@type/graphql";
import getUserName from "utils/string/userName";
import { TOption } from "../../tasks/partials/forms/Select";
import {
  faAlbumCollection,
  faBlog,
  faBooks,
  faCheckSquare,
  faFileLines,
} from "@fortawesome/pro-regular-svg-icons";
import { title } from "process";

export const STATES = ["Published", "Draft", "Scheduled"];
export const COLLECTIONS = [
  {
    icon: faGear,
    value: SmartCollectionEnum.RecentlyViewed,
    title: "Recent",
    label: "Recently Viewed",
    description: "Posts you've opened recently",
  },
  {
    icon: faGear,
    value: SmartCollectionEnum.Popular,
    title: "Popular",
    label: "Most Popular",
    description: "Posts with highest engagement",
  },
  {
    icon: faGear,
    value: SmartCollectionEnum.Recommended,
    title: "Recommended",
    label: "Recommended For You",
    description: "Based on your activity",
  },
  {
    icon: faGear,
    value: SmartCollectionEnum.NewSinceLastVisit,
    title: "Recent Viewed",
    label: "New Since Your Last Visit",
    description: "Posts added since you last checked",
  },
];
export const POST_TYPE = [
  {
    icon: <Icon icon={faPenToSquare} color="primary" size={18} />,
    label: "All Post",
    value: BlogTypeEnum.All,
  },
  {
    icon: <Icon icon={faBlog} color="primary" size={18} />,
    label: "Blogs",
    value: BlogTypeEnum.Blog,
  },
  {
    icon: <Icon icon={faFileLines} color="primary" size={18} />,
    label: "Docs",
    value: BlogTypeEnum.Doc,
  },
];

export function getUsers(users?: GetAllUsersQuery): TOption[] {
  if (!users || !users.getAllMembersOfASpace?.users) return [];
  return users.getAllMembersOfASpace?.users.map(({ member: user }) => ({
    value: user._id,
    label: (
      <button className="flex items-center gap-1">
        <Avatar userId={user._id} className="mr-2" />
        <span className="text-left line-clamp-1 text-fg-dark">
          {getUserName(user)}
        </span>
      </button>
    ),
  }));
}

export function getPostType(): TOption[] {
  return POST_TYPE.map((type) => ({
    value: type.value,
    label: (
      <button className="flex items-center gap-2">
        {type.icon}
        <span className="text-left line-clamp-1">{type.label}</span>
      </button>
    ),
  }));
}

export function getStatus(): TOption[] {
  return STATES.map((state) => ({
    value: state,
    label: (
      <button className="flex items-center gap-1">
        <Icon icon={faCheckSquare} color="primary" className="mr-2" />
        <span className="text-left line-clamp-1">{state}</span>
      </button>
    ),
  }));
}

export function getCollections(): TOption[] {
  return COLLECTIONS.map((collection) => ({
    value: collection.value,
    label: (
      <button className="flex items-center gap-1">
        <Icon icon={faBooks} color="primary" className="mr-2" />
        <span className="text-left line-clamp-1">{collection.title}</span>
      </button>
    ),
  }));
}
