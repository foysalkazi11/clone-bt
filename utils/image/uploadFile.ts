import axios from "axios";

interface UploadUrlResponse {
  uploadUrl: string;
  filePath: string;
  thumbnail?: string;
  image?: string;
  downloadPath: string;
  file_id: string;
}

interface UploadOptions {
  file: File;
  onUploadProgress?: (progress: any) => void;
}

interface UploadResult {
  url: string;
  thumbnail: string;
  downloadPath: string;
  fileId: string;
}

export async function getUploadUrl(
  file: File,
): Promise<{ uploadUrl: string; fileData: UploadResult }> {
  const fileName = file.name;
  const fileType = file.type;

  const response = await axios({
    method: "get",
    url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/file/bigtopa/upload-url?file_name=${fileName}&content_type=${fileType}&request_for=bigtopa`,
  });

  const uploadData: UploadUrlResponse = response.data;
  return {
    uploadUrl: uploadData.uploadUrl,
    fileData: {
      url: uploadData.filePath || "",
      thumbnail: uploadData.thumbnail || uploadData.image || "",
      downloadPath: uploadData.downloadPath || "",
      fileId: uploadData.file_id || "",
    },
  };
}

export async function uploadToUrl(
  uploadUrl: string,
  file: File,
  onUploadProgress?: (progress: any) => void,
): Promise<void> {
  await axios.put(uploadUrl, file, {
    headers: {
      "Content-Type": file.type,
    },
    onUploadProgress,
  });
}

export async function uploadFile(args: UploadOptions): Promise<UploadResult> {
  const { file, onUploadProgress = () => {} } = args;

  const { uploadUrl, fileData } = await getUploadUrl(file);
  await uploadToUrl(uploadUrl, file, onUploadProgress);

  return fileData;
}
