import { MediaTypeEnum } from "@type/graphql";
import axios from "library/axios";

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
  headers: { token: string; account: string },
) => {
  const { data } = await axios.get(`/google-drive/files/${fileId}`, {
    headers: {
      Authorization: headers.token,
      "x-service-account-id": headers.account,
    },
  });
  return data.data as MediaFile;
};

export default getFile;
