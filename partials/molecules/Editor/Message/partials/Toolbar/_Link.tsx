import Icon from "@atomic/atoms/Icon/Icon.component";
import { faLink, faCheck } from "@fortawesome/pro-regular-svg-icons";
import { Editor } from "@tiptap/react";
import React, { useEffect, useState } from "react";
import getBtnClass from "../../utils/getBtnClass";

import styles from "../../Message.module.scss";
import Tippy from "library/tippy";

const LinkTool = ({
  editor,
  disabled,
}: {
  editor: Editor;
  disabled?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  // useEffect(() => {
  //   if (editor?.isFocused) {
  //     setOpen(false);
  //   }
  // }, [editor?.isFocused]);

  const onLinkOpen = () => {
    const previousUrl = editor.getAttributes("link").href;
    setLink(previousUrl);
    setOpen((prev) => !prev);
  };

  const onLinkSave = () => {
    // cancelled
    if (link === null) {
      return setOpen(false);
    }

    // empty
    if (link === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();

      return setOpen(false);
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: link })
      .run();
    setOpen(false);
  };

  return (
    <Tippy content="Link">
      <div className={styles.link}>
        <Tippy
          content={
            <div className={styles.link__options}>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className={styles.link__field}
              />
              <button className={getBtnClass(true)} onClick={onLinkSave}>
                <Icon icon={faCheck} size={13} />
              </button>
            </div>
          }
          trigger="click"
          inlinePositioning
          maxWidth={450}
          interactive
          onHide={() => setOpen(false)}
        >
          <button
            className={getBtnClass(open, "", disabled)}
            onClick={onLinkOpen}
            disabled={disabled}
          >
            <Icon icon={faLink} size={13} />
          </button>
        </Tippy>
      </div>
    </Tippy>
  );
};

export default LinkTool;
