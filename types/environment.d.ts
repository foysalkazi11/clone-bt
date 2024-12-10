declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_HOSTING_DOMAIN: string;
      NEXT_PUBLIC_AWS_REGION: string;
      NEXT_PUBLIC_AWS_APP_CLIENT_ID: string;

      // AMPLIFY COGNITO
      NEXT_PUBLIC_AWS_COGNITO_REGION: string;
      NEXT_PUBLIC_AWS_COGNITO_POOL_ID: string;
      NEXT_PUBLIC_OAUTH_DOMAIN: string;
      NEXT_PUBLIC_REDIRECT_SIGN_IN: string;
      NEXT_PUBLIC_REDIRECT_SIGN_OUT: string;

      NEXT_PUBLIC_TOKEN: string;

      // S3 BUCKET
      NEXT_PUBLIC_IMAGE_DOMAIN: string;
      NEXT_PUBLIC_FILE_UPLOAD_API: string;

      // GRAPHQL ENDPOINT
      NEXT_PUBLIC_GRAPHQL_ENDPOINT: string;

      // ACTIVITY SOCKET
      NEXT_PUBLIC_ACTIVITY_SOCKET: string;

      // AV Meetup URI
      NEXT_PUBLIC_AV_MEETUP_URI: string;

      // All Other Public Types
      [key: `NEXT_PUBLIC_${string}`]: string;
    }
  }
}

export {};
