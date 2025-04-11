import { gql } from "@type";

export const GET_ALL_PROJECTS = gql(`
  query GetAllProjects($input: getAllProjectInput!) {
    getAllProjects(input: $input) {
      projects {
        _id
        name
        slug
        projectKey {
          key
        }
      }
    }
  }
`);

export const CREATE_PROJECT = gql(`
  mutation CreateNewProject($input: CreateNewProjectInput!) {
    createNewProject(input: $input) {
      _id
    }
  }
`);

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
    }
  }
`);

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

gql(`
  fragment Task on Task {
    _id
    name
    type
    reporter {
      _id
    }
    priority
    effort
    order
    assignee {
      _id
      displayName
      firstName
      lastName
    }
    taskId
    energy
    sprintId {
      _id
      projectId {
        _id
        name
      }
    }
    dueDate
    access
    description
    space {
      _id
    }
    projectStateId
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
      ...Task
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
