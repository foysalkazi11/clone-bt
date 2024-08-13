import { CodegenConfig } from "@graphql-codegen/cli";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const config: CodegenConfig = {
  generates: {
    "./types/server/": {
      schema: [
        {
          "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql":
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
