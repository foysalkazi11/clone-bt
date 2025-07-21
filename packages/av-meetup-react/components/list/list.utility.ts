import {
  ComponentType,
  createElement,
  isValidElement,
  ReactElement,
} from "react";

export class ListUtility {
  static renderComponent(
    component?: ComponentType<any> | ReactElement | null,
  ): ReactElement | null {
    if (!component) return null;

    if (isValidElement(component)) {
      return component;
    }

    if (typeof component === "function") {
      return createElement(component);
    }
    return null;
  }

  static isEmpty = (data: ArrayLike<any> | null | undefined) =>
    !data || data.length === 0;
}
