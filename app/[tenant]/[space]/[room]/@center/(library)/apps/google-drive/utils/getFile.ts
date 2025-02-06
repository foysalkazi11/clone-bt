import { MediaTypeEnum } from "@type/graphql";
import { addons } from "library/axios";

export interface MediaFile {
  mediaType: MediaTypeEnum; // or an enum if you have defined one
  name: string;
  url: string;
  image: string;
  // thumbnail: string;
  size: string;
  imageHash?: string;
}

const getFile = async (
  fileId: string,
  headers: { token: string; tenant: string; account: string },
) => {
  const { data } = await addons.get(`/google-drive/files/${fileId}`, {
    headers: {
      Authorization: headers.token,
      Tenant: headers.tenant,
      "x-service-account-id": headers.account,
    },
  });
  return data.data as MediaFile;
};

export default getFile;
