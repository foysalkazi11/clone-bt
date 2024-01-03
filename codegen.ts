import { CodegenConfig } from "@graphql-codegen/cli";

const TOKEN =
  "eyJraWQiOiJtbDQzNlRuQ0l6ZzVpUzlqdlpTRmRwTnB1eWlsR0d0c0pDd1J6YVdQR1ZJPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJjZWJkNDFhZi1kNjM1LTQ1NTMtYWZiMS0wNjgxYTU5ZmE2ZDQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfbnExRjRRTDAxIiwiY29nbml0bzp1c2VybmFtZSI6ImNlYmQ0MWFmLWQ2MzUtNDU1My1hZmIxLTA2ODFhNTlmYTZkNCIsIm9yaWdpbl9qdGkiOiI3MzY3NjI1Yi01NjRlLTQ4MGYtYTA5NS1jNzJiZTFlNzMxZGIiLCJhdWQiOiIzbzRkM3ZqZTJyc2ZrcDEzZ25iamhvNWhoZSIsImV2ZW50X2lkIjoiNTllYmU1NGMtYmRkMy00ZWJhLTg4MGYtMDQ0NzQ4MjhkODYwIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MDM1MDQ2NjEsImV4cCI6MTcwNDI4NTc4MSwiaWF0IjoxNzA0MTk5MzgxLCJqdGkiOiIxNzgyYWFkNS04YzBiLTQ3NjgtOGJlNC01MDQyYTc0MTQ3OWUiLCJlbWFpbCI6Im1kZm95c2Fsa2F6aUBnbWFpbC5jb20ifQ.VHZ4VjM1G-mO6Bn5iQ-zrdDlOkg1bn-W1XkNFXRb_HlHmdOKymHUtwx-_Hbhd1QrIoQtgwN3ZwcGoWIXqJy7ptBFf92FRFMjJ8VY3temeoNxwFsAjRY2zLtLnG2mp6SFy2mVbShbdONx-kV-dAZ7B4f5Nz6m8CyECtHI2j3jbPlPF1S2AhIW1XAlRzSHtidoNV4pnY9ge-l2Ecghc6j7gcCAS_0Hg_x8yFQqykNbywGaxg11sXU857irAxPDsFhEgLUhHfvDN3i_dMYUTBe0n9kbvZ1s7ntVBBJmXse3CQz1V_8sOpNvOc2sxfVaqThtgO2n7gBqSapF2N5I3Oj_1A";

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
      documents: ["./app/**/*.{ts,tsx}", "./partials/**/*.{ts,tsx}"],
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
