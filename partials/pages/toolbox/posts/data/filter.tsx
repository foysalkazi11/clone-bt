import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faGear,
  faLineColumns,
  faSquareKanban,
} from "@fortawesome/pro-solid-svg-icons";
import { GetAllUsersQuery } from "@type/graphql";
import getUserName from "utils/string/userName";
import { TOption } from "../../tasks/partials/forms/Select";

export const STATES = ["Published", "Draft", "Scheduled"];
export const COLLECTIONS = [
  {
    icon: faGear,
    label: "Recently Viewed",
    description: "Posts you've opened recently",
  },
  {
    icon: faGear,
    label: "Most Popular",
    description: "Posts with highest engagement",
  },
  {
    icon: faGear,
    label: "Recommended For You",
    description: "Based on your activity",
  },
  {
    icon: faGear,
    label: "New Since Your Last Visit",
    description: "Posts added since you last checked",
  },
];
export const POST_TYPE = [
  {
    icon: <Icon icon={faSquareKanban} color="primary" size={18} />,
    label: "All",
    value: "all",
  },
  {
    icon: <Icon icon={faSquareKanban} color="primary" size={18} />,
    label: "Blogs",
    value: "blogs",
  },
  {
    icon: <Icon icon={faLineColumns} color="primary" size={18} />,
    label: "Docs",
    value: "docs",
  },
];

export function getUsers(users?: GetAllUsersQuery): TOption[] {
  if (!users || !users.getAllMembersOfASpace?.users) return [];
  return users.getAllMembersOfASpace?.users.map(({ member: user }) => ({
    value: user._id,
    label: (
      <button className="flex items-center gap-1">
        <Avatar userId={user._id} className="mr-2" />
        <span className="text-left line-clamp-1">{getUserName(user)}</span>
      </button>
    ),
  }));
}
