import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Select, {
  TOption,
} from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import { faLock } from "@fortawesome/pro-solid-svg-icons";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { GET_USER_LIST } from "@graphql/user.graphql";
import {
  GetAllUsersQuery,
  GetUserMentionListQuery,
  MySpacesQuery,
} from "@type/graphql";
import { SPACE_ACCESS } from "data/spaces";
import { useParams } from "next/navigation";
import React from "react";
import getUserName from "utils/string/userName";

const Properties = () => {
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
  const { data: myspaces } = useQuery(GET_MY_SPACES);
  return (
    <section className="p-2 grid grid-cols-2 gap-x-4 gap-y-1">
      <Select name="author" label="Author" options={getUsers(data)} />
      <Select name="owner" label="Owner" options={getUsers(data)} />
      <Select name="space" label="Space" options={getSpaces(myspaces)} />
      <Select name="access" label="Access" options={getOptions()} />
    </section>
  );
};

export default Properties;

function getUsers(users?: GetAllUsersQuery): TOption[] {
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

function getSpaces(space?: MySpacesQuery): TOption[] {
  if (!space) return [];
  return space.getMySpaces.map((space) => ({
    value: space.slug,
    label: space.name,
  }));
}

function getOptions(): TOption[] {
  return SPACE_ACCESS.map((access) => ({
    value: access.value,
    label: (
      <button key={access.id}>
        <Icon icon={faLock} color="#22c55e" className="mr-2" />
        {access.id}
      </button>
    ),
  }));
}
