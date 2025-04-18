import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import { faPlus } from "@fortawesome/pro-solid-svg-icons";
import { useState } from "react";

// Reusable AddTags component
type AddTagsProps = {
  tags?: string[];
  onTagsChange?: (tags: string[]) => void;
  label?: string;
  placeholder?: string;
  className?: string;
};
const AddTags = ({
  tags,
  onTagsChange,
  label = "Add tags",
  placeholder = "Enter tag and press Enter",
  className = "",
}: AddTagsProps) => {
  const [tag, setTag] = useState("");

  const addTag = () => {
    if (!tag) return;
    const newTags = [...(tags || []), tag];
    onTagsChange && onTagsChange(newTags);
    setTag("");
  };

  const removeTag = (tagToRemove: string) => {
    if (!tagToRemove) return;
    const newTags = tags?.filter((existingTag) => existingTag !== tagToRemove);
    onTagsChange && onTagsChange(newTags || []);
  };

  return (
    <div className={className}>
      <div className="flex items-center gap-2 pb-4">
        {tags?.map((tagItem) => (
          <Tag
            key={tagItem}
            tagName={tagItem}
            item={tagItem}
            onDelete={() => removeTag(tagItem)}
          />
        ))}
      </div>
      {onTagsChange && (
        <div className="flex items-center gap-2">
          <Textfield
            value={tag}
            onChange={(e) => setTag(e?.target?.value)}
            label={label}
            name="tag"
            placeholder={placeholder}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTag();
              }
            }}
          />
          <Button
            type="button"
            align="center"
            variant="contained"
            color="secondary"
            onClick={addTag}
          >
            <Icon icon={faPlus} size={24} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default AddTags;
