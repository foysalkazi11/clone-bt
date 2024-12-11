import { gql } from "@type/gql";

gql(`
  fragment Application on Application {
    _id
    slug
    name
    description
    logo
  }
  fragment ApplicationSetting on ApplicationSetting {
    _id
    appId {
      ...Application
    }
    isTurnedOn
    installedAt
  }
`);

export const GET_ALL_INSTALLED_APPS = gql(`
  query InstalledApps($input: ApplicationSettingInput!) {
    getAllInstalledApps(input: $input) {
      ...ApplicationSetting
    }
  }
`);

export const GET_RECOMMENDED_APPS = gql(`
  query RecommendedApps($input: ApplicationSettingInput!) {
    getAllRecommendedApps(input: $input) {
      ...ApplicationSetting
    }
  }
`);

export const GET_APP_INFO = gql(`
  query AppDetails($slug: String!) {
    getApplicationBySlugForAdmin(slug: $slug) {
      ...Application
    }
  }
`);

export const GET_APP_SETTINGS_ID = gql(`
  query AppSettingId($input: GetApplicationSettingIdInput!) {
    getApplicationSettingId(input: $input)
  }
`);

export const MODIFY_INSTALLED_APP = gql(`
  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {
    updateAnApplicationSettingForUser(input: $input) {
      ...ApplicationSetting
    }
  }
`);

export const UNINSTALL_APPS = gql(`
  mutation DeleteAnApplicationForUser($appSettingId: String!) {
    deleteAnApplicationForUser(appSettingId: $appSettingId)
  }
`);
