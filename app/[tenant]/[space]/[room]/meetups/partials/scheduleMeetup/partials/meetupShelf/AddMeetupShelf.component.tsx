import Icon from "@atomic/atoms/Icon/Icon.component";
import { faSharedShelf } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

const AddMeetupShelf = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon icon={faSharedShelf} size={24} color="primary" />
          <span>Shelves</span>
        </div>
        <div className="flex items-center gap-1">
          <Icon icon={faPlus} size={12} color="primary" />
          <span className="text-primary text-sm">Add Shelf</span>
        </div>
      </div>
      <p className="text-sm">
        Add shared shelf to make content available during this meeting
      </p>
    </div>
  );
};

export default AddMeetupShelf;
