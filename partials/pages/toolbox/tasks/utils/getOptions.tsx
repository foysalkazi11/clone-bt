import Icon from "@atomic/atoms/Icon/Icon.component";
import { TOption } from "../partials/forms/Select";
import { TIconDictionary as Dictionary } from "../types";

function getEffortMethod(options: Dictionary): TOption[] {
  return Object.entries(options).map(([key, method]) => ({
    value: key,
    label: (
      <button key={key}>
        <Icon icon={method.icon} color={method.color} className="mr-2" />
        {method.label}
      </button>
    ),
  }));
}

export default getEffortMethod;
