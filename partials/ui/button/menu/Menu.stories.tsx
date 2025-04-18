import {
  faEdit,
  faEllipsisV,
  faTrash,
} from "@fortawesome/pro-regular-svg-icons";
import type { Meta, StoryObj } from "@storybook/react";

import Menu from "./Menu.component";
import Icon from "@atomic/atoms/Icon/Icon.component";

const meta: Meta<typeof Menu> = {
  title: "Atoms/Menu",
  tags: ["autodocs"],
  component: Menu,
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "50vh",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Menu",
  args: {
    items: [
      { title: "Edit", icon: faEdit },
      { title: "Delete", icon: faTrash },
    ],
  },
  render: ({ items }) => (
    <Menu items={items}>
      <Icon icon={faEllipsisV} size={30} />
    </Menu>
  ),
};
