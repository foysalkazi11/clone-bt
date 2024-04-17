import axios from "axios";

export async function uploadFile(file: File) {
  const fileName = file.name;
  const fileType = file.type;
  const response = await axios({
    method: "get",
    url: `https://eqcdhpo7l3.execute-api.us-east-1.amazonaws.com/prod/api/v1/file/upload-url?file_name=${fileName}&content_type=${fileType}&request_for=bigtopa`,
  });
  await axios.put(response.data.uploadUrl, file, {
    headers: {
      "Content-Type": fileType,
    },
  });
  return response.data.filePath;
}
