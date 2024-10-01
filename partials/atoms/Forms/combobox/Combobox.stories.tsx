import type { Meta, StoryObj } from "@storybook/react";

import Combobox from "./Combobox.component";

const meta: Meta<typeof Combobox> = {
  title: "Atoms/Forms/Combobox",
  tags: ["autodocs"],
  args: {
    label: "Enter name",
    options: [],
  },
  component: Combobox,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const User: Story = {
  name: "User",
};
