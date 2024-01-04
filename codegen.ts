import { CodegenConfig } from "@graphql-codegen/cli";

const TOKEN =
  "eyJraWQiOiJtbDQzNlRuQ0l6ZzVpUzlqdlpTRmRwTnB1eWlsR0d0c0pDd1J6YVdQR1ZJPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJjZWJkNDFhZi1kNjM1LTQ1NTMtYWZiMS0wNjgxYTU5ZmE2ZDQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfbnExRjRRTDAxIiwiY29nbml0bzp1c2VybmFtZSI6ImNlYmQ0MWFmLWQ2MzUtNDU1My1hZmIxLTA2ODFhNTlmYTZkNCIsIm9yaWdpbl9qdGkiOiI3MzY3NjI1Yi01NjRlLTQ4MGYtYTA5NS1jNzJiZTFlNzMxZGIiLCJhdWQiOiIzbzRkM3ZqZTJyc2ZrcDEzZ25iamhvNWhoZSIsImV2ZW50X2lkIjoiNTllYmU1NGMtYmRkMy00ZWJhLTg4MGYtMDQ0NzQ4MjhkODYwIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MDM1MDQ2NjEsImV4cCI6MTcwNDQzMzI2NiwiaWF0IjoxNzA0MzQ2ODY2LCJqdGkiOiJhY2RkNDc0MS00ZmNkLTQ4NGMtODU0ZS05YzU4N2Y0MmIyOWMiLCJlbWFpbCI6Im1kZm95c2Fsa2F6aUBnbWFpbC5jb20ifQ.W5QKe3qZtfAKdpbdfmgCJHgmFv0lJUKO-YRPZEbjxRFMCgc0ucvIfzUjHwN2AHl8GdAuAB8PRZjNWfrYzIg_WM7fbTiez6hyfAwdnPhFoHw1V7dq2YUZkoxKjZPNcAWIKAJqGec0O73AAQwBCcrxcp3XAaTy22sudItwW6lex7WmaY7OLNnRuSUhtI1EIT1B-4C-ClfaEb54WsVKNTeHD2HJnELDJn_FwEKXtucKf146ErXFipBYGlGvVVEmR_M3NiKV9jBToqeVAcFa37gTu7sG-bXh9Xet_T12tDOul_JB7TuFNoiRNl-VgRz535wm4xbrez_Y5C1kUpdIuXv_hA";

const config: CodegenConfig = {
  generates: {
    "./types/server/": {
      schema: [
        {
          "https://jqti5ncaczglfkfdwxctqcf774.appsync-api.us-east-1.amazonaws.com/graphql": {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: TOKEN,
            },
          },
        },
      ],
      documents: ["./graphql/**/*.{ts,tsx}", "!./graphql/aws/**/*.{ts,tsx}"],
      preset: "client",
      plugins: [],
      presetConfig: {
        gqlTagName: "gql",
        fragmentMasking: false,
      },
    },
    "./types/server/aws/": {
      schema: [
        {
          "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql": {
            headers: {
              Authorization: TOKEN,
            },
          },
        },
      ],
      documents: ["./graphql/aws/**/*.{ts,tsx}"],
      preset: "client",
      plugins: [],
      presetConfig: {
        gqlTagName: "gql",
        fragmentMasking: false,
      },
    },
  },
  ignoreNoDocuments: true,
};

export default config;
