import { faHome } from "@fortawesome/pro-regular-svg-icons";
import type { Meta, StoryObj } from "@storybook/react";
import React from "react";

//@ts-ignore
import Icon from "../../../public/icons/basket.svg";
import IconButton, { IconButtonVariants } from "./IconButton.component";

const meta = {
  title: "Atoms/IconButton",
  tags: ["autodocs"],
  //@ts-ignore
  component: IconButton,
  args: {
    variant: "fade",
    color: "secondary",
  },
  argTypes: {
    icon: {
      table: {
        disable: true,
      },
    },
    variant: {
      options: IconButtonVariants,
      control: { type: "select" },
    },
    // size: {
    //   control: {
    //     type: "custom",
    //     render: ({ onChange, value }) => (
    //       <select onChange={(e) => onChange(e.target.value)} value={value}>
    //         <option value="small">Small</option>
    //         <option value="medium">Medium</option>
    //         <option value="large">Large</option>
    //       </select>
    //     ),
    //   },
    // },
    iconColor: { control: "color" },
    title: { control: "text" },
    active: { control: "boolean" },
    disabled: { control: "boolean" },
    style: { control: "object" },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Its for fontawesome */
export const Base: Story = {
  name: "Fontawesome Icon",
  args: {
    icon: faHome,
  },
};

// /** If the icon is image file then we should pass the image tag as a react children */
export const ImageIcon: Story = {
  name: "Image Icon",
  render: () => (
    <IconButton>
      <img src={Icon.src} alt="Icons" height="30px" />
    </IconButton>
  ),
};
