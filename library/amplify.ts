import { createServerRunner } from "@aws-amplify/adapter-nextjs";

const amplifyConfig = {
  aws_project_region: process.env.NEXT_PUBLIC_AWS_REGION,
  aws_cognito_region: process.env.NEXT_PUBLIC_AWS_COGNITO_REGION,
  aws_user_pools_id: process.env.NEXT_PUBLIC_AWS_COGNITO_POOL_ID,
  aws_user_pools_web_client_id: process.env.NEXT_PUBLIC_AWS_APP_CLIENT_ID,
  aws_appsync_graphqlEndpoint: "https://tzirnvny4rakrfh3ttziiya6ie.appsync-api.us-east-1.amazonaws.com/graphql",
  aws_appsync_region: "us-east-1",
  federationTarget: "COGNITO_USER_POOLS",
};

export const { runWithAmplifyServerContext } = createServerRunner({
  config: amplifyConfig,
});

export default amplifyConfig;
