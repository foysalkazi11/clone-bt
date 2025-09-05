import axios, { AxiosResponse } from "axios";

interface RemoveImageOptions {
  file_id: string;
  file_path: string;
}

interface RemoveImageResponse {
  success: boolean;
  message: string;
}

export async function removeImage(
  options: RemoveImageOptions,
): Promise<RemoveImageResponse> {
  const { file_id, file_path } = options;

  try {
    const response: AxiosResponse<RemoveImageResponse> = await axios({
      method: "DELETE",
      url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/file/bigtopa/delete`,
      data: {
        file_id,
        file_path,
      },
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || error.message;
      throw new Error(`Failed to remove image: ${errorMessage}`);
    }
    throw new Error("Failed to remove image: Unknown error occurred");
  }
}
