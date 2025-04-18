import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";

interface TagProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}
const Tags = (props: TagProps) => {
  const { tags, onChange } = props;
  const [tag, setTag] = useState("");
  function addTag() {
    if (tag.trim() === "") return;
    if (tags.includes(tag)) return;
    onChange([...tags, tag]);
    setTag("");
  }
  function removeTag(tag: string) {
    if (tag.trim() === "") return;
    if (!tags.includes(tag)) return;
    onChange(tags.filter((t) => t !== tag));
    setTag("");
  }
  return (
    <div>
      <h6 className="text-fg-dark pb-3">Tags</h6>
      <div className="flex items-center gap-2">
        <Textfield
          value={tag}
          className="border-none"
          onChange={(e) => setTag(e.target.value)}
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
      <div className="w-full flex items-center gap-2 mt-5">
        {tags?.map((tag) => (
          <Tag key={tag} tagName={tag} item={tag} onDelete={removeTag} />
        ))}
      </div>
    </div>
  );
};

export default Tags;
