import { Node, NodeViewProps, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  ReactNodeViewRenderer,
  ITiptapLink,
} from "@tiptap/react";
import { TextSelection } from "prosemirror-state";
import styles from "./LinkEmbed.module.scss";

const LinkEmbed = Node.create({
  name: "linkEmbed",
  group: "block",
  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      url: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-url"),
      },
      title: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-title"),
      },
      description: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-description"),
      },
      image: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-image"),
      },
      favicon: {
        default: null,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="link-embed"]',
      },
    ];
  },

  renderHTML({ node }) {
    return [
      "article",
      { class: "link" },
      [
        "div",
        { class: "link__content" },
        ["h3", {}, node.attrs.title],
        ["p", {}, node.attrs.description],
        [
          "span",
          { class: "link__url" },
          [
            "img",
            {
              src: node.attrs.favicon,
              alt: "image",
            },
          ],
          ["i", {}, node.attrs.url],
        ],
      ],
      [
        "img",
        {
          src: node.attrs.image,
          alt: "image",
          class: "link__cover",
        },
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(LinkEmbedView);
  },

  addCommands() {
    return {
      setLinkEmbed:
        (metadata: ITiptapLink) =>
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
});

const LinkEmbedView = (props: NodeViewProps) => {
  const { node } = props;
  const attributes = node.attrs as ITiptapLink;

  return (
    <NodeViewWrapper className="react-component">
      <article className={styles.link}>
        <div className={styles.link__content}>
          <h3>{attributes.title}</h3>
          <p>{attributes.description}</p>
          <span className={styles.link__url}>
            <img src={attributes.favicon} alt="image" /> <i>{attributes.url}</i>
          </span>
        </div>
        <img
          src={attributes.image}
          alt="image"
          className={styles.link__cover}
        />
      </article>
    </NodeViewWrapper>
  );
};

export { LinkEmbed };
