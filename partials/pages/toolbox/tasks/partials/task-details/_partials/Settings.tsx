import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { PRIORITY_LEVELS } from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  EFFORT_METHODS,
  STORY_TYPE,
} from "@atomic/pages/toolbox/tasks/data/Story";
import Select, {
  TOption,
} from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import getOptions from "@atomic/pages/toolbox/tasks/utils/getOptions";
import { faLock } from "@fortawesome/pro-solid-svg-icons";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { GET_ALL_SPRINTS, GET_ALL_STORY } from "@graphql/tasks.graphql";
import { GET_USER_LIST } from "@graphql/user.graphql";
import {
  GetAllUsersQuery,
  GetStoriesQuery,
  GetUserMentionListQuery,
  MySpacesQuery,
  ProjectTypeEnum,
  SprintsQuery,
  StoryTypeEnum,
} from "@type/graphql";
import { SPACE_ACCESS } from "data/spaces";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";
import getUserName from "utils/string/userName";

const Settings = () => {
  const params = useParams<Params & { project: string }>();
  const { data: users } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: params.space,
        roomId: params.room !== "" ? params.room : "",
        getAll: true,
      },
    },
  });
  const { data: sprints } = useQuery(GET_ALL_SPRINTS, {
    variables: {
      input: {
        projectId: params.project,
        page: 1,
      },
    },
  });
  const { data: stories } = useQuery(GET_ALL_STORY, {
    variables: {
      getAllStoriesInput2: {
        storyType: StoryTypeEnum.Todo,
        space: params.space,
        room: params.room !== "" ? params.room : "",
      },
    },
  });
  const userOptions = useMemo(() => {
    return getUsers(users);
  }, [users]);
  return (
    <section className="p-2 grid grid-cols-2 gap-x-4 gap-y-1">
      <Select name="assignee" label="Assignee" options={userOptions} />
      <Select name="reporter" label="Reporter" options={userOptions} />
      <Select
        name="priority"
        label="Priority"
        options={getOptions(PRIORITY_LEVELS)}
      />
      <Select name="sprintId" label="Sprint" options={getSprints(sprints)} />
      <Select name="storyId" label="Story" options={getStories(stories)} />
      <Select name="epic" label="Epic" options={[]} />
      <Select name="work" label="Work" options={getAccess()} />
      <Select name="access" label="Access" options={getAccess()} />
    </section>
  );
};

export default Settings;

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

function getSprints(sprints?: SprintsQuery): TOption[] {
  if (!sprints) return [];
  return sprints.getAllSprintForAProject.sprints.map((sprint) => ({
    value: sprint._id,
    label: sprint.name,
  }));
}

function getStories(stories?: GetStoriesQuery): TOption[] {
  if (!stories) return [];
  return stories.getAllStories.stories.map((story) => ({
    value: story._id,
    label: (
      <button className="flex items-center gap-1">
        <Icon icon={STORY_TYPE.TODO["icon"]} color={STORY_TYPE.TODO["color"]} />
        <span className="text-left line-clamp-1">{story.name}</span>
      </button>
    ),
  }));
}

function getAccess(): TOption[] {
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

export function getEffortMethod(): TOption[] {
  return Object.entries(EFFORT_METHODS).map(([key, method]) => ({
    value: key,
    label: (
      <button key={key}>
        <Icon icon={method.icon} color={method.color} className="mr-2" />
        {method.label}
      </button>
    ),
  }));
}
