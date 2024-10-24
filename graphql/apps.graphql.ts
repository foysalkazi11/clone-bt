import { gql } from "@type/gql";

export const GET_ALL_INSTALLED_APPS = gql(`
  query InstalledApps($input: ApplicationSettingInput!) {
    getAllInstalledApps(input: $input) {
      _id
      appId {
        _id
        description
        logo
        name
        redirect_url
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
        _id
        logo
        name
        authentication_url
        version
        description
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
