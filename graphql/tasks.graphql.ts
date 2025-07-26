import { gql } from "@type";

gql(`
  fragment StorySummary on Story {
    _id
    storyId: id
    name
    storyType
    vision
    story
    owner {
      _id
      firstName
      lastName
      displayName
    }
    parentId {
      _id
      name
    }
    createdAt
  }
`);

gql(`
  fragment Story on Story {
    _id
    storyId: id
    name
    owner {
      _id
      firstName
      lastName
      displayName
    }
    createdBy {
      _id
      firstName
      lastName
      displayName
    }
    parentId {
      _id
    }
    storyType
    spaceId {
      slug
      name
    }
    updatedAt
    createdAt
    access
  }
`);

export const GET_ALL_STORY = gql(`
  query GetStories(
    $limit: Int
    $page: Int
    $space: String
    $storyType: StoryTypeEnum
    $room: String
  ) {
    getAllStories(
      input: {
        limit: $limit
        page: $page
        space: $space
        storyType: $storyType
        room: $room
      }
    ) {
      stories {
        ...StorySummary
      }
      total
    }
  }
`);

export const GET_STORY_OPTIONS = gql(`
  query StoryOptions($getAllStoriesInput2: getAllProjectInput!) {
    getAllStories(input: $getAllStoriesInput2) {
      stories {
         _id
        name
      }
    }
  }
`);

export const CREATE_STORY = gql(`
  mutation CreateStory($input: CreateNewStoryInput!) {
    createNewStory(input: $input) {
      ...StorySummary
    }
  }
`);

export const DELETE_STORY = gql(`
  mutation DeleteAStory($storyId: String!) {
    deleteAStory(storyId: $storyId)
  }
`);

/**
 * Theme Related Queries
 */
gql(`
  fragment ThemeStory on Story {
    ...Story
    vision
    goal
    mission
  }
`);

export const GET_THEME = gql(`
  query Theme($storyId: String) {
    getAStory(storyId: $storyId) {
      ...ThemeStory
    }
  }
`);

export const EDIT_THEME = gql(`
  mutation EditTheme($input: EditStoryInput!) {
    editAStory(input: $input) {
      ...ThemeStory
    }
  }
`);

/**
 * Mega Do Related Queries
 */
gql(`
  fragment MegadoStory on Story {
    ...Story
    story
    criteria  
  }
`);

export const GET_MEGADO = gql(`
  query Megado($storyId: String) {
    getAStory(storyId: $storyId) {
      ...MegadoStory
    }
  }
`);

export const EDIT_MEGADO = gql(`
  mutation EditMegado($input: EditStoryInput!) {
    editAStory(input: $input) {
      ...MegadoStory
    }
  }
`);

/**
 * Project Related Queries
 */

gql(`
  fragment ProjectStory on Story {
    ...Story
    story
    criteria  
    projectType
    effortMethod
  }
`);

export const GET_PROJECT = gql(`
  query Project($storyId: String) {
    getAStory(storyId: $storyId) {
      ...ProjectStory
    }
  }
`);

export const EDIT_PROJECT = gql(`
  mutation EditProject($input: EditStoryInput!) {
    editAStory(input: $input) {
      ...ProjectStory
    }
  }
`);

/**
 * Todo Related Queries
 */

gql(`
  fragment TodoStory on Story {
    ...Story
    story
    criteria
    effortEstimate
    progress {
      done
      percentage
      total
    }
  }
`);

export const GET_TODO = gql(`
  query Todo($storyId: String) {
    getAStory(storyId: $storyId) {
      ...TodoStory
    }
  }
`);

export const EDIT_TODO = gql(`
  mutation EditTodo($input: EditStoryInput!) {
    editAStory(input: $input) {
      ...TodoStory
    }
  }
`);

/**
 * Project State Related Queries
 */

export const GET_ALL_PROJECT_STATE = gql(`
  query ProjectState($projectId: ID!) {
    getAllProjectState(projectId: $projectId) {
      _id
      stateName
      order
    }
  }
`);

export const EDIT_PROJECT_STATE = gql(`
  mutation EditAProjectState($input: EditProjectState!) {
    editAProjectState(input: $input) {
      _id
      stateName
      order
    }
  }
`);

/**
 * Sprint Related Queries
 */

gql(`
  fragment Sprint on Sprint {
    _id
    name
    startDate
    endDate
    isActive
    sprintGoal
    endTime
    startTime
    duration
  }
`);

export const GET_ALL_SPRINTS = gql(`
  query Sprints($input: getAllSprintsInput!) {
    getAllSprintForAProject(input: $input) {
      sprints {
        ...Sprint
      }
    }
  }
`);

export const CREATE_SPRINT = gql(`
  mutation CreateSprint($input: CreateNewSprintInput!) {
    createNewSprint(input: $input) {
      ...Sprint
    }
  }
`);

export const EDIT_SPRINT = gql(`
  mutation EditSprint($input: EditSprint!) {
    editASprint(input: $input) {
      ...Sprint
    }
  }
`);

/**
 * Task Related Queries
 */

gql(`
  fragment Task on Task {
    _id
    taskId
    name
    type
    priority
    order
    projectStateId
    assignee {
      _id
      displayName
      firstName
      lastName
    }
    sprintId {
      _id
      projectId {
        _id
        name
      }
    }
    dueDate
  }
`);

gql(`
  fragment TaskDetail on Task {
    ...Task
    description
    access
    labels
    space {
      _id
    }
    storyId {
      _id
    }
    reporter {
      _id
      displayName
      firstName
      lastName
    }
    createdAt
    updatedAt
  }
`);

export const GET_TASKS_FOR_ALL_PROJECTS = gql(`
  query AllTasks($input: GetAllTasksForMyProjectsInput!) {
    getAllTasksForMyProjects(input: $input) {
      ...Task
    }
  }
`);

export const GET_TASKS_BY_SPRINT = gql(`
  query Tasks($sprintId: ID) {
    getAllTasksForASprint(sprintId: $sprintId) {
      ...Task
    }
  }
`);

export const GET_TASKS_FOR_ACTIVE_SPRINT = gql(`
  query ActiveTasks($projectId: ID!) {
    getAllTasksForAnActiveSprint(projectId: $projectId) {
      ...Task
    }
  }
`);

export const GET_TASK = gql(`
  query Task($taskId: ID!) {
    getATask(taskId: $taskId) {
      ...TaskDetail
    }
  }
`);

export const CREATE_TASK = gql(`
  mutation CreateTask($input: CreateNewTaskInput!) {
    createNewTask(input: $input) {
      ...Task
    }
  }
`);

export const EDIT_TASKS = gql(`
  mutation EditATask($input: EditATask!) {
    editATask(input: $input) {
      ...Task
    }
  }
`);

export const DELETE_TASK = gql(`
  mutation DeleteTask($taskId: ID!) {
    removeATask(taskId: $taskId)
  }
`);

/**
 * Task Related Queries
 */

gql(`
  fragment RelatedTask on RelatedTaskData {
    _id
    storyId
    relation
    status
    taskType
    title
  }
`);

export const GET_ALL_RELATED_ENTITIES = gql(`
  query RelatedTasks($sourceId: ID!) {
    getAllRelatedEntities(sourceId: $sourceId) {
      ...RelatedTask
    }
  }
`);

export const CREATE_RELATED_TASK = gql(`
  mutation CreateNewTaskRelation($input: CreateTaskRelationshipInput!) {
    createNewTaskRelation(input: $input) {
      ...RelatedTask
    }
  }
`);

export const GET_ALL_ENTITIES = gql(`
  query GetAllEntities($input: GetAllEntitiesInput!) {
    getAllEntities(input: $input) {
      storyId
      status
      taskType
      title
      _id
    }
  }
`);
