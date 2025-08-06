import styles from "../Message.module.scss";

import React, {
  KeyboardEvent,
  KeyboardEventHandler,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { ReactRenderer } from "@tiptap/react";
import tippy, { Instance, Props } from "tippy.js";

import { LazyQueryExecFunction, useReactiveVar } from "@apollo/client";
import {
  GetUserMentionListQuery,
  Exact,
  MentionListFilter,
} from "@type/graphql";
import { SuggestionOptions } from "@tiptap/suggestion";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import Status from "@atomic/atoms/Status/Status.component";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Mention from "@tiptap/extension-mention";
import { PluginKey } from "@tiptap/pm/state";

export enum ExtendedMention {
  Mention = "MENTION",
  PrivateMention = "PRIVATE_MENTION",
}

type TGetSuggestion = LazyQueryExecFunction<
  GetUserMentionListQuery,
  Exact<{
    input: MentionListFilter;
  }>
>;
const suggestion = (
  getSuggestion: TGetSuggestion,
  space: string,
  char: string = "@",
): Omit<SuggestionOptions<any>, "editor"> => ({
  items: async ({ query }: { query: string }) => {
    if (query === "")
      return [
        {
          _id: "space",
          displayName: "Space",
          firstName: "Everyone",
          lastName: "in space",
        },
      ];
    const suggestion = await getSuggestion({
      variables: {
        input: {
          searchTerm: query,
          spaceId: space,
        },
      },
      pollInterval: 5000,
    });

    return [
      ...(query.startsWith("s")
        ? [
            {
              _id: "space",
              displayName: "Space",
              firstName: "Everyone",
              lastName: "in space",
            },
          ]
        : []),
      ...(suggestion.data?.getUserMentionList ?? []),
    ];
  },

  render: () => {
    let reactRenderer: ReactRenderer<any>;
    let popup: any;

    return {
      onStart: (props) => {
        if (!props.clientRect) {
          return;
        }

        reactRenderer = new ReactRenderer(MentionList, {
          props: {
            ...props,
            char,
          },
          editor: props.editor,
        });

        popup = tippy("body" as unknown as Element, {
          getReferenceClientRect: props.clientRect as unknown as () => DOMRect,
          appendTo: () => document.body,
          content: reactRenderer.element,
          showOnCreate: true,
          interactive: true,
          trigger: "manual",
          placement: "bottom-start",
          maxWidth: "auto",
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

interface MentionListProps {
  items: GetUserMentionListQuery["getUserMentionList"];
  char: string;
  command: (props: any) => void;
  onMention: any;
}

export const MentionList = forwardRef<any, MentionListProps>((props, ref) => {
  const { id: tenant } = useTenant();
  const status = useReactiveVar(userStatus);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      const mention = {
        id: { _id: item._id, char: props.char },
        label: item.displayName,
      };
      props.command(mention);
    }
  };

  const upHandler = () => {
    setSelectedIndex(
      (selectedIndex + props.items.length - 1) % props.items.length,
    );
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % props.items.length);
  };

  const enterHandler = (event: KeyboardEvent) => {
    selectItem(selectedIndex);
    event.stopPropagation();
  };

  useEffect(() => setSelectedIndex(0), [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === "ArrowUp") {
        upHandler();
        return true;
      }

      if (event.key === "ArrowDown") {
        downHandler();
        return true;
      }

      if (event.key === "Enter") {
        enterHandler(event);
        return true;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        selectItem(selectedIndex);
        return true;
      }

      return false;
    },
  }));

  return (
    <ul className={styles.mention__suggestions}>
      {props.items.length ? (
        props.items.map((item, index) => (
          <li
            role="button"
            tabIndex={index}
            aria-pressed="false"
            key={index}
            className={`${styles.mention__suggestion} ${
              index === selectedIndex
                ? styles["mention__suggestion--selected"]
                : ""
            }`}
            onClick={() => selectItem(index)}
          >
            <img
              className={styles.mention__suggestion__image}
              src={
                item._id === "space"
                  ? `${process.env.NEXT_PUBLIC_IMAGE_DOMAIN}/${tenant}/logo`
                  : imagePaths.profile(tenant, item._id, "avatar", true)
              }
              alt="Logo"
            />
            <b className={styles.mention__suggestion__displayname}>
              {props.char}
              {item?.displayName}
            </b>
            <Status
              online={status[item._id]?.online ?? false}
              size="small"
              className="ml-1 mr-1"
            />
            {item?.firstName && (
              <span className={styles.mention__suggestion__name}>
                {item?.firstName} {item?.lastName}
              </span>
            )}
          </li>
        ))
      ) : (
        <li className={styles.mention__suggestion}>No result</li>
      )}
    </ul>
  );
});

MentionList.displayName = "MentionList";

export const CustomMention = Mention.extend({
  name: "customMention",
  addKeyboardShortcuts() {
    return {
      "Mod-l": () => this.editor.commands.toggleBulletList(),
    };
  },
});
