import { mergeAttributes, Node, NodeViewProps } from "@tiptap/core";
import {
  ITiptapImage,
  ITiptapLink,
  NodeViewWrapper,
  ReactNodeViewRenderer,
} from "@tiptap/react";
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

import styles from "./ImageEditor.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faAlignCenter,
  faAlignLeft,
  faAlignRight,
  faMagnifyingGlass,
} from "@fortawesome/pro-light-svg-icons";
import { faCrop } from "@fortawesome/pro-regular-svg-icons";
import { TextAlignOptions } from "@tiptap/extension-text-align";
import { TextSelection } from "@tiptap/pm/state";

// Custom Image Node Extension
export const ImageEditor = Node.create({
  name: "resizableImage",

  group: "block",

  atom: true,

  addAttributes() {
    return {
      file: {
        default: null,
      },
      src: {
        default: "",
      },
      alt: {
        default: null,
      },
      width: {
        default: "auto",
      },
      height: {
        default: "auto",
      },
      alignment: {
        default: "center", // Default alignment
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
    const style = `
      text-align: ${HTMLAttributes.alignment || "center"};
    `;
    return ["div", { style }, ["img", mergeAttributes(HTMLAttributes)]];
  },

  addCommands() {
    return {
      setImageEmbed:
        (metadata: ITiptapImage) =>
        ({ chain, editor }) => {
          return (
            chain()
              .insertContent([
                {
                  type: this.name,
                  attrs: metadata,
                },
                {
                  type: "paragraph",
                  content: [],
                },
              ])
              // Move to the end of the newly inserted content
              .command(({ tr, dispatch }) => {
                if (dispatch) {
                  const pos = tr.selection.$head.after();
                  tr.setSelection(TextSelection.create(tr.doc, pos));
                  tr.scrollIntoView();
                }
                return true;
              })
              .focus()
              .run()
          );
        },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageComponent);
  },
});

const ImageComponent = (props: NodeViewProps) => {
  const { node, updateAttributes } = props;
  const attributes = node.attrs as ITiptapImage;

  console.log(node.attrs);

  const imgRef = React.useRef<HTMLImageElement>(null);
  // const [align, setAlign] = useState<any>("center");

  useEffect(() => {
    if (!attributes.file) return;
    const file = attributes.file;
    const fileName = attributes.file.name;
    const folderName = "space_blogs";
    axios({
      method: "post",
      headers: {
        "content-type": "image/png",
      },
      url: `${process.env.NEXT_PUBLIC_FILE_UPLOAD_API}/api/v1/image/convert-webp?image_name=${fileName}&folder_name=${folderName}`,
      data: file,
    }).then((res) => {
      const url = res.data?.data?.file_url;
      if (url) {
        updateAttributes({ src: url, file: null });
      }
    });
  }, [attributes.file, updateAttributes]);

  const handleResize = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    direction: "left" | "right",
  ) => {
    e.preventDefault();
    if (!imgRef.current) return;

    const img = imgRef.current;
    const startWidth = img.offsetWidth;
    const aspectRatio = img.naturalWidth / img.naturalHeight;
    const startX = e.clientX;

    const handleMouseMove = (e: MouseEvent) => {
      const delta =
        direction === "right" ? e.clientX - startX : startX - e.clientX;
      const newWidth = Math.max(50, startWidth + delta); // Minimum width to prevent too small resizing
      const newWidthPx = `${newWidth}px`;
      const newHeight = newWidth / aspectRatio;

      img.style.width = newWidthPx;
      img.style.height = `${newHeight}px`; // Maintain aspect ratio
      updateAttributes({ width: newWidthPx });
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleAlignment = (alignment: string) => {
    // console.log(alignment);
    // setAlign(alignment);
    updateAttributes({ alignment });
  };

  return (
    <NodeViewWrapper>
      <div style={{ textAlign: attributes.alignment }}>
        <figure
          className={styles.figure}
          style={{ display: "inline-block", width: attributes.width }}
        >
          <div className={styles.figure__overlay}>&nbsp;</div>
          <button
            className={styles.figure__resize_left}
            onMouseDown={(e) => handleResize(e, "left")}
          >
            &nbsp;
          </button>
          <img
            ref={imgRef}
            src={
              attributes.file && Object.keys(attributes.file).length
                ? URL.createObjectURL(attributes.file)
                : attributes.src
            }
            alt={attributes.alt}
            style={{ width: attributes.width, height: "auto" }}
          />
          <menu className={styles.figure__menu}>
            <button onClick={() => handleAlignment("left")}>
              <Icon icon={faAlignLeft} />
            </button>
            <button onClick={() => handleAlignment("center")}>
              <Icon icon={faAlignCenter} />
            </button>
            <button onClick={() => handleAlignment("right")}>
              <Icon icon={faAlignRight} />
            </button>
          </menu>
          <button
            className={styles.figure__resize_right}
            onMouseDown={(e) => handleResize(e, "right")}
          >
            &nbsp;
          </button>
        </figure>
      </div>
    </NodeViewWrapper>
  );
};
