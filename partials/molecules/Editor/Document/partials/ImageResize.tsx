import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import React, { useCallback, useEffect, useRef, useState } from "react";

// Custom resizable image component
const ResizableImage = ({ node, updateAttributes }: any) => {
  const [isResizing, setIsResizing] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const startResizeRef = useRef({ x: 0, width: 0 });

  const handleMouseDown = useCallback((e: any) => {
    if (!imageRef.current) return;
    e.preventDefault();
    setIsResizing(true);
    startResizeRef.current = {
      x: e.clientX,
      width: imageRef.current.width,
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: any) => {
      if (!isResizing) return;

      const delta = e.clientX - startResizeRef.current.x;
      const newWidth = Math.max(100, startResizeRef.current.width + delta);

      updateAttributes({
        width: newWidth,
      });
    },
    [isResizing, updateAttributes],
  );

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <div className="relative inline-block">
      <img
        ref={imageRef}
        src={node.attrs.src}
        alt={node.attrs.alt}
        width={node.attrs.width}
        className="max-w-full"
      />
      <div
        className="absolute right-0 bottom-0 w-4 h-4 cursor-se-resize bg-white border border-gray-300"
        onMouseDown={handleMouseDown}
      />
    </div>
  );
};

// Custom image extension
const ResizableImageExtension = Node.create({
  name: "resizableImage",

  group: "block",

  inline: false,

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
        default: "auto",
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "img[src]",
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ["img", HTMLAttributes];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImage);
  },
});

export default ResizableImageExtension;
