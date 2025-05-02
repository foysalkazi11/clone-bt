import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Select, {
  SelectProps,
  TOption,
} from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import { GET_USER_LIST } from "@graphql/user.graphql";
import { GetAllUsersQuery } from "@type/graphql";
import { useParams } from "next/navigation";
import React from "react";
import getUserName from "utils/string/userName";

const UserSelect = (props: SelectProps) => {
  const params = useParams<Params>();
  const { data } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: params.space,
        roomId: params.room !== "" ? params.room : "",
        getAll: true,
      },
    },
  });

  return <Select {...props} options={getUsers(data)} />;
};

export default UserSelect;

function getUsers(users?: GetAllUsersQuery): TOption[] {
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
