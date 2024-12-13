import type { Meta, StoryObj } from "@storybook/react";

import ReadMore from "./Clamp.component";

const meta: Meta<typeof ReadMore> = {
  title: "Atoms/ReadMore",
  component: ReadMore,
};

export default meta;
type Story = StoryObj<typeof ReadMore>;

export const Base: Story = {
  name: "Default",
  args: {
    /** Text Content */
    children:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint, repudiandae beatae minima, esse assumenda vitae excepturi nesciunt aliquid nobis voluptate asperiores pariatur minus harum itaque id molestias, in rem. Vel, itaque molestiae, in et ab rerum neque voluptates ullam asperiores ratione eaque iure deleniti aperiam. Modi voluptates sint libero ut quos unde magnam ipsam maxime tenetur amet doloremque rerum odit porro eaque voluptatibus fugit dolorem facilis, ad, sunt, delectus laboriosam explicabo? Quasi, sequi dicta aliquam ullam eum, illo ducimus inventore veritatis accusantium sed rerum voluptatibus vel, maiores obcaecati perferendis ut eos ad quos tempora! Quae in ducimus recusandae officia reprehenderit nesciunt sed animi similique deserunt tempora voluptate, est consequatur, necessitatibus voluptatum asperiores commodi dolor ea iusto dolorem. Possimus obcaecati cum quasi quis necessitatibus iure quae placeat, soluta assumenda ipsam nesciunt id magnam minus consequatur dolorum unde numquam aspernatur suscipit nulla laboriosam fuga? Quasi labore aliquid consequatur eligendi doloribus explicabo dolores error quisquam tenetur! Ad et omnis voluptate est vitae eligendi, rerum cupiditate facilis nobis, libero earum exercitationem laboriosam. Quidem dicta veniam nulla veritatis, hic iste consectetur laudantium temporibus placeat. Deserunt, ab atque facilis alias consequatur recusandae, velit, eos natus perferendis aut dolore? Doloremque maiores facere, nisi eligendi veritatis optio in atque quo. Odit nulla ad et illum dignissimos nostrum ipsum quis inventore repellat fugiat quod, porro rerum neque eligendi adipisci? Quis aliquid cumque a nihil laboriosam voluptates consequatur veniam fuga, rerum cum? Illo cum veniam non earum commodi numquam! Beatae labore consequatur ipsum dolore vel nostrum ipsam omnis, provident eum itaque alias doloribus exercitationem. Aliquam alias laudantium labore voluptate porro quas expedita dicta, illo cupiditate tempora id assumenda ipsam rem maxime dolorem quis quae sed, odit eveniet",
  },
};
