import type { Meta, StoryObj } from "@storybook/react";

import Textarea from "./Textarea.component";

const meta: Meta<typeof Textarea> = {
  title: "Atoms/Forms/Textarea",
  tags: ["autodocs"],
  component: Textarea,
  args: {
    label: "Label",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
};
