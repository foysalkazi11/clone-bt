import { MockedProvider } from "@apollo/client/testing";
import {
  render,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Feed from "./SpaceThread.component";
import {
  GET_SPACE_MESSAGES,
  CREATE_POST,
  SUBSCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";

window.HTMLElement.prototype.scrollIntoView = function () {};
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
vi.mock("@/app/hooks/interface/useIntersectionObserver", () => ({
  default: vi.fn().mockReturnValue(() => {}),
}));

describe("Space Thread", () => {
  beforeEach(async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Feed />
      </MockedProvider>,
    );
  });

  describe("Fetching Data", () => {
    it("should show the loading message", async () => {
      const text = screen.queryByText(/Loading/)!;
      //@ts-ignore
      expect(text).toBeInTheDocument();
      await waitForElementToBeRemoved(text);
    });

    it("should remove loading after fetching data", async () => {
      await waitFor(() => screen.getByText(/Foysal/i));

      const text = screen.queryByText(/Loading/i);
      //@ts-ignore
      expect(text).not.toBeInTheDocument();
    });

    it("should render without error", async () => {
      //@ts-ignore
      expect(await screen.findByText(/Foysal/i)).toBeInTheDocument();
    });

    it.todo("should handle error message");
  });

  describe("Posting Message", () => {
    it("should post message without error", async () => {
      const editor = screen.getByTestId("editor");

      const user = userEvent.setup();
      await user.type(editor, "lorem ipsum wahidhello world");

      const btn = screen.getByRole("button", { name: /submit/i });
      await user.click(btn);

      screen.debug();
    });
    it.todo("should render posted message in the list");
  });
});

const spaceId = "6541fb2b6bb5c182179337d6";
const email = "8jOJt@example.com";
const message = "I am a testing message";
const mocks = [
  {
    request: {
      query: GET_SPACE_MESSAGES,
      variables: {
        spaceId,
        nextToken: "",
      },
      fetchPolicy: "cache-and-network",
      
    },
    result: {
      data: {
        listMessagesForSpace: {
          items: [
            {
              _id: "03f188ae-599e-46ac-879b-c0041c5aa164",
              content:
                '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"dfghtyeryhdfh"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
              createdAt: "2023-12-04T13:06:08.508Z",
              files: null,
              ownerEmail: "mdfoysalkazi@gmail.com",
              spaceId: "6541fb2b6bb5c182179337d6",
              owner: {
                displayName: "Foysal",
                firstName: "Md Foysal",
                image:
                  "https://j88wgcjqa6.execute-api.us-east-1.amazonaws.com/prod/img/first_folder/IMG_0335.JPG.webp",
                lastName: "Kazi",
                __typename: "OwnerProfile",
              },
              __typename: "Message",
            },
          ],
          nextToken:
            "03f188ae-599e-46ac-879b-c0041c5aa164|6541fb2b6bb5c182179337d6|2023-12-04T13:06:08.508Z",
        },
      },
    },
  },
  {
    delay: 300,
    request: {
      query: SUBSCRIBE_SPACE_MESSAGE,
      variables: {
        spaceId,
      },
    },
    result: {
      data: {
        onCreateMessageBySpaceId: {
          _id: "03f188ae-599e-46ac-879b-c0041c5aa164",
          content:
            '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"dfghtyeryhdfh"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
          createdAt: "2023-12-04T13:06:08.508Z",
          files: null,
          ownerEmail: "mdfoysalkazi@gmail.com",
          spaceId: "6541fb2b6bb5c182179337d6",
          owner: {
            displayName: "Foysal",
            firstName: "Md Foysal",
            image:
              "https://j88wgcjqa6.execute-api.us-east-1.amazonaws.com/prod/img/first_folder/IMG_0335.JPG.webp",
            lastName: "Kazi",
            __typename: "OwnerProfile",
          },
          __typename: "Message",
        },
      },
    },
  },
  {
    request: {
      query: CREATE_POST,
      variables: {
        spaceId,
        message: message,
        email,
        files: [],
      },
    },
    result: {
      data: {
        createMessage: {
          _id: "TEMP_ID",
          content: message,
          createdAt: "2023-11-23T10:38:59.321Z",
          files: [],
          ownerEmail: email,
          spaceId: "6541fb2b6bb5c182179337d6",
          owner: {
            displayName: name,
            firstName: "",
            image:
              "https://j88wgcjqa6.execute-api.us-east-1.amazonaws.com/prod/img/first_folder/IMG_0335.JPG.webp",
            lastName: "",
          },
        },
      },
    },
  },
];
