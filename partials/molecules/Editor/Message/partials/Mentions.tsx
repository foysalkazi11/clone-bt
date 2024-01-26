import styles from "../Message.module.scss";

import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { ReactRenderer } from "@tiptap/react";
import tippy from "tippy.js";

import USERS from "data/users";
import { LazyQueryExecFunction } from "@apollo/client";
import { GetUserMentionListQuery, Exact, MentionListFilter } from "@type/graphql";

type TGetSuggestion = LazyQueryExecFunction<
  GetUserMentionListQuery,
  Exact<{
    input: MentionListFilter;
  }>
>;
const suggestion = (getSuggestion: TGetSuggestion) => ({
  items: async ({ query }) => {
    const suggestion = await getSuggestion({
      variables: {
        input: {
          searchTerm: query,
        },
      },
    });
    return suggestion.data.getUserMentionList;
  },

  render: () => {
    let reactRenderer;
    let popup;

    return {
      onStart: (props) => {
        if (!props.clientRect) {
          return;
        }
        reactRenderer = new ReactRenderer(MentionList, {
          props: {
            ...props,
          },
          editor: props.editor,
        });

        popup = tippy("body", {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: reactRenderer.element,
          showOnCreate: true,
          interactive: true,
          trigger: "manual",
          placement: "bottom-start",
        });
      },

      onUpdate(props) {
        reactRenderer.updateProps(props);

        if (!props.clientRect) {
          return;
        }

        popup[0].setProps({
          getReferenceClientRect: props.clientRect,
        });
      },

      onKeyDown(props) {
        if (props.event.key === "Escape") {
          popup[0].hide();

          return true;
        }

        return reactRenderer.ref?.onKeyDown(props);
      },

      onExit() {
        popup[0].destroy();
        reactRenderer.destroy();
      },
    };
  },
});

export default suggestion;

type User = (typeof USERS)[number];
interface MentionListProps {
  items: User[];
  command: (props: any) => void;
  onMention: any;
}

const MentionList = forwardRef<any, MentionListProps>((props, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index) => {
    const item = props.items[index];
    if (item) {
      const mention = { id: item._id, label: item.displayName };
      props.command(mention);
    }
  };

  const upHandler = () => {
    setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % props.items.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => setSelectedIndex(0), [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }) => {
      if (event.key === "ArrowUp") {
        upHandler();
        return true;
      }

      if (event.key === "ArrowDown") {
        downHandler();
        return true;
      }

      if (event.key === "Enter") {
        enterHandler();
        return true;
      }

      return false;
    },
  }));

  return (
    <div className={styles.mention__suggestions}>
      {props.items.length ? (
        props.items.map((item, index) => (
          <button
            className={`${styles.mention__suggestion} ${
              index === selectedIndex ? styles["mention__suggestion--selected"] : ""
            }`}
            key={index}
            onClick={() => selectItem(index)}
          >
            {item.displayName}
          </button>
        ))
      ) : (
        <div className="item">No result</div>
      )}
    </div>
  );
});

MentionList.displayName = "MentionList";
