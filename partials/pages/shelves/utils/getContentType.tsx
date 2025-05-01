import Icon from "@atomic/atoms/Icon/Icon.component";
import { SHELF_CONTENT_TYPE } from "../data/filter";
import { TOption } from "@atomic/pages/toolbox/tasks/partials/forms/Select";

function getContentTypes(): TOption[] {
  return SHELF_CONTENT_TYPE.map((type) => ({
    value: type.value,
    label: (
      <button className="flex items-center gap-1">
        <i className="w-4 h-4 mr-2 flex items-center justify-center">
          <Icon icon={type.icon} color="primary" size={16} />
        </i>
        <span className="text-left line-clamp-1 text-fg-dark">
          {type.title}
        </span>
      </button>
    ),
  }));
}

export default getContentTypes;
