import axios from "axios";

interface UploadOptions {
  file: File;
  request_id?: string | number;
  onUploadProgress?: (progress: any) => void;
}
export async function uploadFile(args: UploadOptions) {
  const { file, request_id, onUploadProgress = () => {} } = args;
  const fileName = file.name;
  const fileType = file.type;
  const response = await axios({
    method: "get",
    url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}?file_name=${fileName}&content_type=${fileType}&request_for=bigtopa&request_id=${request_id}`,
  });
  await axios.put(response.data.uploadUrl, file, {
    headers: {
      "Content-Type": fileType,
    },
    onUploadProgress,
  });
  return {
    url: response.data.filePath || "",
    thumbnail: response.data.thumbnail || "",
    downloadPath: response.data.downloadPath || "",
    fileId: response.data.request_id || "",
  };
}
