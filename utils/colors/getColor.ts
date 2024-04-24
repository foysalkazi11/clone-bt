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

export function hexToRgba(hex: string, opacity: number) {
  // Remove '#' if present
  hex = hex.replace("#", "");

  // Parse hex to RGB
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  // Return RGBA string
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}
