import { addons } from "library/axios";

const shareFile = async (args: {
  fileId: string;
  context: { space: string; room: string };
  headers: { token: string; account: string; tenant: string };
}) => {
  const { fileId, context, headers } = args;
  try {
    addons.post(
      `/google-drive/files/${fileId}/share`,
      {
        space: context.space,
        room: context.room,
      },
      {
        headers: {
          Tenant: headers.tenant,
          Authorization: headers.token,
          "x-service-account-id": headers.account,
        },
      },
    );
    return true;
  } catch (error) {
    return false;
  }
};

export default shareFile;
