// import { theme } from "configs/themes";

/** To get the hexa color code for a named color */
function getColor(color?: string) {
  switch (color) {
    case "primary":
      return "var(--primary)";
    case "secondary":
      return "var(--secondary)";
    case "white":
      return "var(--background-light)";
    case "gray":
      return "var(--color-grey-1)";
    case "success":
      return "var(--color-accepted)";
    case "pending":
      return "var(--color-pending)";
    case "rejected":
      return "var(--color-rejected)";
    case "warning":
      return "var(--color-warning)";
    case "warning-light":
      return "var(--color-warning-light)";
    case "warning-dark":
      return "var(--color-warning-dark)";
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
