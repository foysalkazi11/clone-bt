import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCheck, faTag, faTrash } from "@fortawesome/pro-light-svg-icons";
import React from "react";

interface SelectedActionsBarProps {
  selectedCount: number;
  onAddTag?: () => void;
  onDelete?: () => void;
  className?: string;
}

const SelectedActionsBar: React.FC<SelectedActionsBarProps> = ({
  selectedCount,
  onAddTag,
  onDelete,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center p-3 bg-[var(--background)] ${className}`}
    >
      <div className="flex items-center">
        <Icon icon={faCheck} size={16} color="primary" />

        <span className="ml-2 text-sm font-medium text-primary">
          {selectedCount} selected
        </span>
      </div>

      <div className="ml-auto flex items-center space-x-2">
        {onAddTag && (
          <button
            className="flex items-center px-3 py-1 text-sm rounded-md hover:text-primary"
            onClick={onAddTag}
          >
            <Icon icon={faTag} size={14} className="mr-1" color="primary" />
            Add Tag
          </button>
        )}
        {onDelete && (
          <button
            className="flex items-center px-3 py-1 text-sm rounded-md hover:text-primary"
            onClick={onDelete}
          >
            <Icon icon={faTrash} size={14} className="mr-1" color="primary" />
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default SelectedActionsBar;
