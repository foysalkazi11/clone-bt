import axios from "axios";

interface UploadOptions {
  file: File;
  onUploadProgress?: (progress: any) => void;
}
export async function uploadFile(args: UploadOptions) {
  const { file, onUploadProgress = () => {} } = args;
  const fileName = file.name;
  const fileType = file.type;
  const response = await axios({
    method: "get",
    url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/file/bigtopa/upload-url?file_name=${fileName}&content_type=${fileType}&request_for=bigtopa`,
  });
  axios.put(response.data.uploadUrl, file, {
    headers: {
      "Content-Type": fileType,
    },
    onUploadProgress,
  });
  return {
    url: response.data.filePath || "",
    thumbnail: response.data.thumbnail || response.data.image || "",
    downloadPath: response.data.downloadPath || "",
    fileId: response.data.file_id || "",
  };
}
