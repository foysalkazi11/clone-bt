import React, { useState } from "react";
import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

export type UpdateMediaInfoProps = {
  name: string;
  description: string;
  tags?: string[];
  onSave: (info: {
    name: string;
    description: string;
    tags?: string[];
  }) => Promise<void>;
  onCancel?: () => void;
  className?: string;
  buttonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
};

const UpdateMediaInfo = ({
  name = "",
  description = "",
  tags = [],
  onSave,
  onCancel,
  className = "",
  buttonText = "Update",
  cancelButtonText = "Cancel",
  showCancelButton = false,
}: UpdateMediaInfoProps) => {
  const [mediaInfo, setMediaInfo] = useState<{ [key: string]: any }>({
    name,
    description,
  });
  const [loading, setLoading] = useState(false);

  const updateMediaInfo = (fieldName: string, value: string) => {
    setMediaInfo((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSave = async () => {
    if (!mediaInfo?.name) return;
    const info = {
      tags,
      name: mediaInfo?.name || name || "",
      description: mediaInfo?.description || description || "",
    };
    try {
      setLoading(true);
      await onSave(info);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className={`flex items-center flex-col gap-4 py-2 ${className}`}>
      <Textfield
        label="Name"
        name="name"
        value={mediaInfo?.name || ""}
        onChange={(e) => updateMediaInfo("name", e?.target?.value)}
      />
      <Textarea
        label="Description"
        name="description"
        value={mediaInfo?.description || ""}
        onChange={(e) => updateMediaInfo("description", e?.target?.value)}
        style={{ minHeight: "3rem" }}
      />
      <div className="flex self-end gap-2">
        {showCancelButton && onCancel && (
          <Button
            type="button"
            align="center"
            variant="outlined"
            color="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelButtonText}
          </Button>
        )}
        <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? <Spinner /> : buttonText}
        </Button>
      </div>
    </div>
  );
};

export default UpdateMediaInfo;
