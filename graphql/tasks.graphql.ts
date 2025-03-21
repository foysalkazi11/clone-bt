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

export const GET_ALL_SPRINTS = gql(`
  query Sprints($input: getAllSprintsInput!) {
    getAllSprintForAProject(input: $input) {
      sprints {
        _id
        name
        startDate
        endDate
        isActive
      }
    }
  }
`);

export const CREATE_SPRINT = gql(`
  mutation CreateSprint($input: CreateNewSprintInput!) {
    createNewSprint(input: $input) {
      _id
    }
  }
`);
