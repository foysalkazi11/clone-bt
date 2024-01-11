import { theme } from "configs/themes";

/** To get the hexa color code for a named color */
function getColor(color?: string) {
  switch (color) {
    case "primary":
      return theme.color.primary;
    case "secondary":
      return theme.color.secondary;
    case "white":
      return theme.color.white;
    case "gray":
      return theme.color.gray;
    default:
      return color;
  }
}

export default getColor;
