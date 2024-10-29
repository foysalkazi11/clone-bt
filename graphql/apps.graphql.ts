import { gql } from "@type/gql";

gql(`
  fragment Application on Application {
    _id
    slug
    name
    description
    logo
    redirect_url
    authentication_url
  }
`);

export const GET_ALL_INSTALLED_APPS = gql(`
  query InstalledApps($input: ApplicationSettingInput!) {
    getAllInstalledApps(input: $input) {
      _id
      appId {
        ...Application
      }
      isTurnedOn
    }
  }
`);

export const GET_RECOMMENDED_APPS = gql(`
  query RecommendedApps($input: ApplicationSettingInput!) {
    getAllRecommendedApps(input: $input) {
      _id
      appId {
        ...Application
      }
    }
  }
`);

export const MODIFY_INSTALLED_APP = gql(`
  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {
    updateAnApplicationSettingForUser(input: $input) {
      _id
    }
  }
`);
