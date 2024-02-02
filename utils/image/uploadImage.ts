import imageCompression, { Options } from "browser-image-compression";
import axios from "axios";

async function uploadImage(file: File, folderName: string = "tenant", config?: Options) {
  const fileName = file.name;
  const options: Options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1200,
    useWebWorker: true,
    initialQuality: 0.8,
    ...config,
  };
  return imageCompression(file, options).then((file) =>
    axios({
      method: "post",
      headers: {
        "content-type": "image/png",
      },
      url: `https://eqcdhpo7l3.execute-api.us-east-1.amazonaws.com/prod/api/v1/image/convert-webp?image_name=${fileName}&folder_name=${folderName}`,
      data: file,
    }),
  );
}

export default uploadImage;
