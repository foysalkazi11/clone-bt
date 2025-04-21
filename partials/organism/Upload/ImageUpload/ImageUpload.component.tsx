import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useRef, useEffect, useCallback } from "react";

type ImageUploadProps = {
  existingImage?: File | string | null;
  onImageChange?: (image: File | string | null) => void;
  maxSizeMB?: number;
  acceptedTypes?: string[];
};

export default function ImageUpload({
  existingImage = null,
  onImageChange = () => {},
  maxSizeMB = 5,
  acceptedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"],
}: ImageUploadProps) {
  const [image, setImage] = useState<File | string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImage(existingImage);
  }, [existingImage]);

  const validateAndSetImage = useCallback(
    (file: File) => {
      setError("");

      // Validate file type
      if (!acceptedTypes.includes(file.type)) {
        setError(
          `File type not accepted. Please upload ${acceptedTypes.join(", ")}`,
        );
        return;
      }

      // Validate file size
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File is too large. Maximum size is ${maxSizeMB}MB`);
        return;
      }

      setImage(file);
      onImageChange(file);
    },
    [acceptedTypes, maxSizeMB, onImageChange],
  );

  useEffect(() => {
    // Setup paste event listener
    const handlePaste = (e: ClipboardEvent) => {
      if (e.clipboardData && e.clipboardData.items) {
        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf("image") !== -1) {
            const file = items[i].getAsFile();
            if (file) {
              // Create a unique file name
              const uniqueFileName = `${file.name.split(".")[0]}_${Date.now()}.${file.name.split(".").pop()}`;
              const uniqueFile = new File([file], uniqueFileName, {
                type: file.type,
              });
              validateAndSetImage(uniqueFile);
            }
            break;
          }
        }
      }
    };

    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [validateAndSetImage]);

  //   useEffect(() => {
  //     // Notify parent component when image changes
  //     onImageChange(image);
  //   }, [image, onImageChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetImage(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetImage(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleBrowseClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const removeImage = () => {
    setImage(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const getImageUrl = (img: File | string | null): string => {
    if (!img) return "";
    return typeof img === "string" ? img : URL.createObjectURL(img);
  };

  return (
    <div className="w-full">
      <div
        className={`border border-dashed border-[var(--secondary)]  rounded-lg ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"}`}
      >
        {image ? (
          <div className="relative p-4">
            {/* <button
              type="button"
              onClick={removeImage}
              className="absolute top-6 right-6 p-1 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
            >
              <FontAwesomeIcon icon={faTimes} className="text-gray-700" />
            </button> */}
            <IconButton
              className="absolute top-6 right-6"
              onClick={removeImage}
              icon={faTimes}
              variant="white"
              size={24}
            />
            <div className="flex justify-center">
              <img
                src={getImageUrl(image)}
                alt="Preview"
                className="max-h-64 rounded-lg object-contain"
              />
            </div>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="p-8 flex flex-col items-center justify-center"
          >
            <div className="mb-4 text-gray-500">
              <svg
                className="w-10 h-10 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
            </div>
            <p className="text-sm text-gray-600 text-center">
              Drag and drop an image here,{" "}
              <span
                className="text-[var(--secondary)] font-medium cursor-pointer hover:underline"
                onClick={handleBrowseClick}
              >
                browse
              </span>{" "}
              to choose a file, or paste from clipboard(Ctrl+V/Cmd+V)
            </p>
            <span className="text-xs text-gray-500 mt-2">
              Accepted formats:{" "}
              {acceptedTypes.map((type) => type.split("/")[1]).join(", ")} (Max:{" "}
              {maxSizeMB}MB)
            </span>
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept={acceptedTypes.join(",")}
              onChange={handleChange}
            />
          </div>
        )}
      </div>

      {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
    </div>
  );
}
