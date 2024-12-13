import type { Meta, StoryObj } from "@storybook/react";
import { Fragment } from "react";

import LoaderComponent from "./Loader.component";

const meta: Meta<typeof LoaderComponent> = {
  title: "Atoms/Loader",
  component: LoaderComponent,
};

export default meta;
type Story = StoryObj<typeof LoaderComponent>;

export const Default: Story = {
  name: "Loader",
  args: {},
};
