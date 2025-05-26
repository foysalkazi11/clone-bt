import Tippy from "library/tippy";
import React, { forwardRef, LegacyRef, useId } from "react";

import styles from "../../Message.module.scss";
import getBtnClass from "../../utils/getBtnClass";
import {
  faArrowTurnDownRight,
  faBold,
  faCode,
  faItalic,
  faListOl,
  faListUl,
  faQuoteRight,
  faSend,
  faStrikethrough,
} from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FileTool from "./_File";
import LinkTool from "./_Link";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { Editor } from "@tiptap/react";
import { useUser } from "context/Auth.context";

interface ToolbarProps {
  id?: string;
  loading: boolean;
  editor: Editor;
  onSubmit: () => void;
  onUpload: (files: FileList | null) => Promise<void>;
}
const Toolbar = (props: ToolbarProps) => {
  const { id, editor, onSubmit, onUpload, loading } = props;
  const { id: userId } = useUser();
  return (
    <div className={styles.toolbar}>
      <div className={styles.toolbar__btns}>
        <Tippy content="Enter">
          <button
            className={getBtnClass()}
            onClick={() => editor.commands.enter()}
          >
            <Icon icon={faArrowTurnDownRight} size={13} />
          </button>
        </Tippy>
        <Tippy content="Bold">
          <button
            className={getBtnClass(editor?.isActive("bold"))}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Icon icon={faBold} size={13} />
          </button>
        </Tippy>
        <Tippy content="Italic">
          <button
            className={getBtnClass(editor?.isActive("italic"))}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Icon icon={faItalic} size={13} />
          </button>
        </Tippy>
        <Tippy content="Strikethrough">
          <button
            className={getBtnClass()}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <Icon icon={faStrikethrough} size={13} />
          </button>
        </Tippy>
        <Tippy content="Blockquote">
          <button
            className={getBtnClass(editor?.isActive("blockquote"))}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <Icon icon={faQuoteRight} size={13} />
          </button>
        </Tippy>
        <Tippy content="Ordered List">
          <button
            className={getBtnClass()}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <Icon icon={faListOl} size={13} />
          </button>
        </Tippy>
        <Tippy content="Unordered List">
          <button
            className={getBtnClass()}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <Icon icon={faListUl} size={13} />
          </button>
        </Tippy>
        <Tippy content="Codeblock">
          <button
            className={getBtnClass(editor?.isActive("codeBlock"))}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            <Icon icon={faCode} size={13} />
          </button>
        </Tippy>
        <LinkTool editor={editor} />
        <FileTool id={id} onContentsUpload={onUpload} />
      </div>

      <SubmitButton
        className={`${styles.toolbar__send}`}
        onClick={onSubmit}
        ref={null}
        loading={loading}
        disabled={!userId}
      />
    </div>
  );
};

export default Toolbar;

type SubmitButtonProps = React.ComponentPropsWithRef<"button"> & {
  loading?: boolean;
};

const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  (props, ref) => {
    return (
      <button
        aria-label="Submit"
        {...props}
        ref={ref as LegacyRef<HTMLButtonElement> | undefined}
        className={`${props.className} ${props.disabled ? "opacity-80 cursor-not-allowed" : ""}`}
      >
        {props?.loading ? (
          <Spinner size={13} variant="white" />
        ) : (
          <Icon size={13} icon={faSend} />
        )}
      </button>
    );
  },
);

SubmitButton.displayName = "SubmitButton";
