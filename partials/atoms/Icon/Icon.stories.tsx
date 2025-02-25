import { faThumbsUp } from "@fortawesome/pro-regular-svg-icons";
import type { Meta, StoryObj } from "@storybook/react";

import Icon from "./Icon.component";

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Base: Story = {
  name: "Default",
  args: {
    icon: faThumbsUp,
    color: "primary",
    size: "1.2500rem",
  },
};
