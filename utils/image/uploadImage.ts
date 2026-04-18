import imageCompression, { Options } from "browser-image-compression";
import axios, { AxiosResponse } from "axios";

interface AImage {
  data: {
    blurhash_code: string;
    image: string;       // URL of uploaded image (API returns { data: { image: url } })
    file_url?: string;   // legacy field name, kept for compatibility
  };
}

interface UploadOptions {
  file: File;
  folderName: string;
  request_id?: string | number;
  config?: Options;
  onUploadProgress?: (progress: any) => void;
}
export async function uploadImage(
  args: UploadOptions,
): Promise<AxiosResponse<AImage, any>> {
  const {
    file,
    folderName = "tenant",
    request_id,
    config,
    onUploadProgress = () => {},
  } = args;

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
      url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/image/convert-webp?image_name=${fileName}&folder_name=${folderName}&request_for=bigtopa&request_id=${request_id}`,
      data: file,
      onUploadProgress,
    }),
  );
}

export async function uploadImageByPath(
  file: File,
  path: string = "tenant",
  config?: Options,
  brand?: boolean,
): Promise<any> {
  const options: Options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1200,
    useWebWorker: true,
    initialQuality: 0.8,
    ...config,
  };

  let queryParams = `path=${path}`;
  if (brand) queryParams += `&brand=${brand}`;

  try {
    const compressedFile = await imageCompression(file, options);
    const response = await axios({
      method: "post",
      headers: {
        "content-type": "image/png",
      },
      url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/space/upload_image?${queryParams}`,
      data: compressedFile,
    });
    console.log("Image uploaded successfully");
    console.log(response);
    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
}