// Replace your-framework with the framework you are using, e.g. react-vite, nextjs, nextjs-vite, etc.
import type { Meta, StoryObj } from "@storybook/react-vite";

import Tag from "./Tag";

//👇 This default export determines where your story goes in the story list
const meta = {
  title: "Ui/Tag",
  component: Tag,
  tags: ["autodocs"],
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    //👇 The args you need here will depend on your component
    text: "First",
  },
};

export const Blue: Story = {
  args: {
    text: "First",
    color: "blue",
  },
};

export const Pink: Story = {
  args: {
    text: "Second",
    color: "pink",
  },
};

export const Orange: Story = {
  args: {
    text: "Third",
    color: "orange",
  },
};

// Tipagem para controlar o gap no Storybook
type MultipleStoryArgs = {
  gap: number;
};

// Cria um Story com os 3 objetos.
export const Multiple: StoryObj<MultipleStoryArgs> = {
  args: {
    gap: 8,
  },
  argTypes: {
    gap: {
      control: {
        type: "range",
        min: 0,
        max: 32,
        step: 2,
      },
    },
  },

  render: (args) => (
    <div style={{ display: "flex", gap: `${args.gap}px` }}>
      <Tag text="First" color="blue" />
      <Tag text="Second" color="pink" />
      <Tag text="Third" color="orange" />
    </div>
  ),
};
