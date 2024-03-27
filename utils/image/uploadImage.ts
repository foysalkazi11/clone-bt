import imageCompression, { Options } from "browser-image-compression";
import axios from "axios";

async function uploadImage(file: File, path: string = "tenant", config?: Options) {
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
      url: `https://eqcdhpo7l3.execute-api.us-east-1.amazonaws.com/prod/api/v1/space/upload_image?path=${path}`,
      data: file,
    }),
  );
}

export default uploadImage;
