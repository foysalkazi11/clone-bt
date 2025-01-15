import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import React, { useState, useRef, useEffect } from "react";

// Custom Image Node Extension
export const ResizableImage = Node.create({
  name: "resizableImage",

  group: "block",

  atom: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      alt: {
        default: null,
      },
      width: {
        default: "100%",
      },
      height: {
        default: "auto",
      },
      cropX: {
        default: 0,
      },
      cropY: {
        default: 0,
      },
      cropWidth: {
        default: "100%",
      },
      cropHeight: {
        default: "100%",
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "img[src]",
        getAttrs: (el) => ({
          src: el.getAttribute("src"),
          alt: el.getAttribute("alt"),
          width: el.getAttribute("width"),
          height: el.getAttribute("height"),
        }),
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ["img", HTMLAttributes];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageComponent);
  },
});

const ImageComponent = () => {
  return (
    <img
      src="https://plus.unsplash.com/premium_photo-1681422570054-9ae5b8b03e46?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5zcGxhc2glMjBhcHB8ZW58MHx8MHx8fDA%3D"
      alt="image"
      width="100%"
      height="auto"
    />
  );
};
