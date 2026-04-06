import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Upload from "@atomic/organism/Upload/Upload.component";
import { faCloudArrowUp } from "@fortawesome/pro-regular-svg-icons";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { uploadImage } from "utils/image/uploadImage";

interface Thumbnail {
  title: string;
  subtitle: string;
  thumbnail: string;
  onUpload: (url: string) => void;
  onRemove: () => void;
}
const Thumbnail = (props: Thumbnail) => {
  const { title, subtitle, thumbnail, onUpload, onRemove } = props;

  const onUploadImage = async (files: FileList) => {
    onUpload(URL.createObjectURL(files[0]));
    const response = await uploadImage({
      file: files[0],
      folderName: "blogs",
    });
    onUpload(response.data.data.file_url ?? "");
  };

  return (
    <fieldset>
      <h5 className="">{title}</h5>
      <p className="text-sm my-1 text-fg-light">{subtitle}</p>

      {thumbnail ? (
        <div className="h-28 relative mt-2 border border-gray-300 rounded-lg">
          <IconButton
            icon={faTimes}
            variant="primary"
            size={20}
            iconSize={12}
            onClick={onRemove}
            className="absolute top-1 right-1 invisible"
          />
          <img
            src={thumbnail}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <Upload
          className="border border-secondary border-dashed h-28 w-full flex items-center justify-center rounded-lg p-7 mt-2 [&>p]:text-center [&>p]:text-sm [&>i]:text-secondary"
          dragClass="bg-red"
          onUpload={onUploadImage}
        >
          {(isDragging) =>
            isDragging ? (
              <Icon icon={faCloudArrowUp} size={50} />
            ) : (
              <p>
                Drag and drop file here or <i>browse</i> to choose file
              </p>
            )
          }
        </Upload>
      )}
    </fieldset>
  );
};

export default Thumbnail;
