import { InviteStatusType } from "@type/graphql";

export const theme = {
  color: {
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    dark: "var(--border)",
    white: "var(--background-light)",
    gray: "var(----color-grey-1)",
  },
  text: {
    light: "var(--foreground-light)",
    regular: "var(--foreground)",
    dark: "var(--foreground-dark)",
  },
  status: {
    [InviteStatusType.Accepted]: "var(--color-accepted)",
    [InviteStatusType.Pending]: "var(--color-pending)",
    [InviteStatusType.Rejected]: "var(--color-rejected)",
    default: "var(--color-default)",
  },
};
