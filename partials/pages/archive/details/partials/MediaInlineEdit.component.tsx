import React, { useEffect, useState } from "react";
import styles from "../page.module.scss";
import {
  getMediaMetadata,
  MediaInfo,
} from "@atomic/organism/MediaInfo/MediaInfo.organism";
import Tag from "@atomic/atoms/Tag/Tag.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faLock,
  faCheck,
  faTimes,
  faPencil,
} from "@fortawesome/pro-solid-svg-icons";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import InlineEditableText from "@atomic/atoms/InlineEditableText/InlineEditableText.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import TagInput from "@atomic/atoms/TagInput/TagInput.component";
import useToUpdateMediaData from "hooks/api/useToUpdateMediaData";
import { useParams } from "next/navigation";

type MediaInlineEditProps = {
  media: MediaDataType;
  thumbnail: string;
  setIsAccessView?: React.Dispatch<React.SetStateAction<boolean>>;
};

interface EditableMediaState {
  name: string;
  description: string;
  tags: string[];
}

const MediaInlineEdit = ({
  media,
  thumbnail,
  setIsAccessView = () => {},
}: MediaInlineEditProps) => {
  const [editableState, setEditableState] = useState<EditableMediaState>({
    name: media?.name || "",
    description: media?.description || "",
    tags: media?.tags || [],
  });
  const { onMediaUpdate: onUpdateMedia, loading } = useToUpdateMediaData();
  const params = useParams();
  const mediaId = params?.mediaId;
  // Update state when media prop changes
  useEffect(() => {
    setEditableState({
      name: media?.name || "",
      description: media?.description || "",
      tags: media?.tags || [],
    });
  }, [media]);

  const updateField = (field: keyof EditableMediaState, value: any) => {
    setEditableState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveField = (field: keyof EditableMediaState) => {
    if (onUpdateMedia && editableState[field] !== media[field]) {
      onUpdateMedia({
        editId: (mediaId as string) || "",
        editableObject: {
          [field]: editableState[field],
        },
      });
    }
  };

  const handleAddTag = (tag: string) => {
    if (!editableState.tags.includes(tag)) {
      const newTags = [...editableState.tags, tag];
      updateField("tags", newTags);
      if (onUpdateMedia) {
        onUpdateMedia({
          editId: (mediaId as string) || "",
          editableObject: {
            tags: newTags,
          },
        });
      }
    }
  };

  const handleRemoveTag = (item: string) => {
    const tagToRemove = item;
    const newTags = editableState.tags.filter((tag) => tag !== tagToRemove);
    updateField("tags", newTags);
    if (onUpdateMedia) {
      if (onUpdateMedia) {
        onUpdateMedia({
          editId: (mediaId as string) || "",
          editableObject: {
            tags: newTags,
          },
        });
      }
    }
  };

  return (
    <div className={styles.mediaDetailsContainer}>
      <div className="flex items-center justify-between gap-4">
        {thumbnail && (
          <img src={thumbnail} alt="thm" className="w-7 h-7 object-cover" />
        )}
        <div className="flex-1">
          <InlineEditableText
            value={editableState.name}
            onChange={(value) => updateField("name", value)}
            onSave={() => handleSaveField("name")}
            className={styles.mediaDetailsContainer__descriptionBody}
          />
        </div>
        <IconButton icon={faLock} onClick={() => setIsAccessView(true)} />
      </div>

      <div>
        <h4 className={styles.mediaDetailsContainer__title}>Description</h4>
        <InlineEditableText
          value={editableState.description}
          onChange={(value) => updateField("description", value)}
          onSave={() => handleSaveField("description")}
          multiline
          className={styles.mediaDetailsContainer__descriptionBody}
          placeholder="Add a description..."
        />
      </div>
      <div>
        <h4 className={styles.mediaDetailsContainer__title}>Tags</h4>
        <div className={styles.mediaDetailsContainer__tagsContainer}>
          {editableState.tags.map((tag) => (
            <Tag
              key={tag}
              tagName={tag}
              onDelete={() => handleRemoveTag(tag)}
            />
          ))}
          <TagInput onAdd={handleAddTag} />
        </div>
      </div>
      {/* <div>
                    <h4 className={styles.mediaDetailsContainer__title}>
                      Pricing
                    </h4>
                    <div
                      className={styles.mediaDetailsContainer__pricingContainer}
                    >
                      <Textfield
                        label="Cost"
                        readOnly
                        value={media?.pricing?.cost}
                      />
                      <Textfield
                        label="Discount"
                        readOnly
                        value={media?.pricing?.discount}
                      />
                    </div>
                  </div> */}
      <div>
        <h4 className={styles.mediaDetailsContainer__title}>Properties</h4>
        <div>
          <MediaInfo info={getMediaMetadata(media)} />
        </div>
      </div>
    </div>
  );
};

export default MediaInlineEdit;
