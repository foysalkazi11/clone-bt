import { CodegenConfig } from "@graphql-codegen/cli";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;
const API_SERVER = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;

const config: CodegenConfig = {
  generates: {
    "./types/server/": {
      schema: [
        {
          "https://mxfslocnfrgffhnq54t54k7lb4.appsync-api.us-east-1.amazonaws.com/graphql":
            {
              // @ts-ignore
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: TOKEN,
              },
            },
        },
        "./graphql/schema/client.graphql",
      ],
      documents: ["./graphql/**/*.{ts,tsx}", "!./graphql/aws/**/*.{ts,tsx}"],
      preset: "client",
      plugins: [],
      presetConfig: {
        gqlTagName: "gql",
        fragmentMasking: false,
      },
    },
  },
  hooks: { afterAllFileWrite: ["prettier --write", "eslint --fix"] },
  ignoreNoDocuments: true,
};

export default config;
