import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Mock, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import MessageForm from "./Message.component";

document.createRange = () => {
  const range = new Range();

  range.getBoundingClientRect = () => new DOMRect(1, 1, 10, 10);

  range.getClientRects = () => {
    return {
      item: () => null,
      length: 0,
      [Symbol.iterator]: vi.fn(),
    };
  };
  range.setStart = () => {};
  range.setEnd = () => {};

  return range;
};

vi.stubGlobal("scrollBy", () => {});
vi.stubGlobal("ClipboardEvent", class EmptyClass {});
vi.stubGlobal("DragEvent", class EmptyClass {});

describe("Message", () => {
  describe("Submitting editor content", () => {
    afterEach(cleanup);
    beforeEach(() => {});

    // it("should submit on clicking send button", async () => {
    //   const onClick = vi.fn();
    //   const onResize = vi.fn();

    //   render(<MessageForm onClick={onClick} onResize={onResize} />);

    //   const editor = screen.getByTestId("editor");
    //   const btn = screen.getByRole("button", { name: /submit/i });

    //   const user = userEvent.setup();
    //   await user.type(editor, "hello world");
    //   await user.click(btn);

    //   expect(onClick).toBeCalledWith(matchText("hello world"));
    // });

    it("should submit on clicking enter button", async () => {
      const onClick = vi.fn();
      const onResize = vi.fn();

      render(<MessageForm onClick={onClick} />);

      const editor = screen.getByTestId("editor");
      const btn = screen.getByRole("button", { name: /submit/i });

      const user = userEvent.setup();

      await user.type(editor, "hello world");
      await user.keyboard("[Enter]");
    });
  });
});

function matchText(text: string) {
  return expect.objectContaining({
    content: [
      {
        attrs: {
          textAlign: "left",
        },
        content: [
          {
            text: text,
            type: "text",
          },
        ],
        type: "paragraph",
      },
    ],
    type: "doc",
  });
}
