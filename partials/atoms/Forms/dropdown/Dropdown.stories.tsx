import type { Meta, StoryObj } from "@storybook/react";

import Dropdown from "./Dropdown.component";

const meta: Meta<typeof Dropdown> = {
  title: "Atoms/Forms/Dropdown",
  tags: ["autodocs"],
  args: {
    label: "Enter name",
  },
  component: Dropdown,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Dropdown",
};
