import type { Meta, StoryObj } from "@storybook/react";

import Textfield from "./Textfield.component";

const meta: Meta<typeof Textfield> = {
  title: "Atoms/Forms/Textfield",
  tags: ["autodocs"],
  component: Textfield,
  args: {
    label: "Label",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const User: Story = {
  name: "User",
};
