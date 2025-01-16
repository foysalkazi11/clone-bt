import { useLazyQuery, useQuery } from "@apollo/client";
import { IconDefinition, faCheck } from "@fortawesome/pro-light-svg-icons";
import {
  faAlignCenter,
  faAlignJustify,
  faAlignLeft,
  faAlignRight,
  faBold,
  faH1,
  faH2,
  faH3,
  faH4,
  faH5,
  faH6,
  faImage,
  faItalic,
  faLink,
  faListOl,
  faListUl,
  faQuoteRight,
  faStrikethrough,
} from "@fortawesome/pro-regular-svg-icons";
import { Editor, EditorContent, useEditor } from "@tiptap/react";
import { Level } from "@tiptap/extension-heading";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, Fragment, useEffect, useState } from "react";

import styles from "./index.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { GET_ARCHIVES, LINK_PREVIEW } from "@graphql/shelf.graphql";
import { useSpace } from "context/Space.context";
import { TippyPopover } from "library/tippy";
import isValidLink from "utils/string/isValidLink";

const getBtnClass = (isActive?: boolean, customClass?: string) => {
  return `${styles.toolbar__btn} ${isActive ? styles["toolbar__btn--active"] : ""} ${customClass || ""}`;
};

interface DocumentEditorProps {
  height?: string;
  editor: any;
  archiveState: [string, Dispatch<string>];
}

const DocumentEditor = (props: DocumentEditorProps) => {
  const { height, editor, archiveState } = props;
  const [archive, setArchive] = archiveState;

  const { id: spaceId } = useSpace();
  const { data } = useQuery(GET_ARCHIVES, {
    variables: { input: { spaceId } },
  });

  return (
    <div className={styles.editor}>
      <div className={styles.toolbar}>
        <div className={styles.toolbar__btns}>
          <HeaderTool editor={editor} />
          <button
            className={getBtnClass(editor?.isActive("bold"))}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            <Icon icon={faBold} size={15} />
          </button>
          <button
            className={getBtnClass(editor?.isActive("italic"))}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <Icon icon={faItalic} size={15} />
          </button>
          <button
            className={getBtnClass()}
            onClick={() => editor?.chain().focus().toggleStrike().run()}
          >
            <Icon icon={faStrikethrough} size={15} />
          </button>
          <button
            className={getBtnClass(editor?.isActive("blockquote"))}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          >
            <Icon icon={faQuoteRight} size={15} />
          </button>
          <AlignTool editor={editor} />
          <button
            className={getBtnClass()}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <Icon icon={faListOl} size={15} />
          </button>
          <button
            className={getBtnClass()}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <Icon icon={faListUl} size={15} />
          </button>
          <LinkTool editor={editor} />
          <ImageTool editor={editor} />
        </div>
        <select
          className={styles.toolbar__folders}
          value={archive}
          onChange={(e) => {
            setArchive(e.target.value);
          }}
        >
          <option value=""></option>
          {data?.getAllSpaceArchives.map((archive) => (
            <option key={archive._id} value={archive._id}>
              <Icon icon={faImage} size={15} />
              {archive.archiveInfo.archiveName}
            </option>
          ))}
        </select>
      </div>
      <EditorContent
        editor={editor}
        style={{ height: height || "auto" }}
        className={styles.editor__field}
        onClick={() => !editor?.isFocused && editor?.chain().focus()}
      />
    </div>
  );
};

type TAligns = keyof typeof Aligns;
const Aligns = {
  left: faAlignLeft,
  right: faAlignRight,
  justify: faAlignJustify,
  center: faAlignCenter,
};
const AlignTool = ({ editor }: { editor: Editor }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (editor?.isFocused) {
      setOpen(false);
    }
  }, [editor?.isFocused]);

  const onOptionChoose = (item: string) => {
    editor?.commands.setTextAlign(item);
    setOpen(false);
  };

  const align = Object.keys(Aligns).find((key) =>
    editor?.isActive({ textAlign: key }),
  ) as TAligns;

  return (
    <TippyPopover
      content={
        <div className={styles.align__options}>
          {Object.keys(Aligns).map((item: string) => (
            <button
              key={item}
              onClick={() => onOptionChoose(item)}
              className={getBtnClass(editor?.isActive({ textAlign: item }))}
            >
              <Icon icon={Aligns[item as TAligns]} size={15} />
            </button>
          ))}
        </div>
      }
      placement="bottom"
    >
      <div className={styles.align}>
        <button
          className={getBtnClass(open, styles.align__active)}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon icon={Aligns[align] ?? faAlignLeft} size={15} />
        </button>
      </div>
    </TippyPopover>
  );
};

type HeadersType = {
  [key: number]: TFontawesomeIcon;
};
const Headers: HeadersType = {
  1: faH1,
  2: faH2,
  3: faH3,
  4: faH4,
  5: faH5,
  6: faH6,
};

const HeaderTool = ({ editor }: { editor: Editor }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (editor?.isFocused) {
      setOpen(false);
    }
  }, [editor?.isFocused]);

  const onOptionChoose = (level: Level) => {
    editor?.chain().focus().toggleHeading({ level }).run();
    setOpen(false);
  };

  const header =
    Object.keys(Headers).find((key) =>
      editor?.isActive("heading", { level: +key }),
    ) || "1";

  return (
    <div className={styles.align}>
      <button
        className={getBtnClass(
          editor?.isActive("heading"),
          styles.align__active,
        )}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon icon={Headers[+header]} size={15} />
      </button>
      {open && (
        <div className={styles.align__options}>
          {Object.keys(Headers).map((item: string) => (
            <button
              key={item}
              onClick={() => onOptionChoose(+item as Level)}
              className={getBtnClass(
                editor?.isActive("heading", { level: +item }),
              )}
            >
              <Icon icon={Headers[+item]} size={15} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const LinkTool = ({ editor }: { editor: Editor }) => {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  const [getMetaData] = useLazyQuery(LINK_PREVIEW);

  useEffect(() => {
    if (editor?.isFocused) {
      setOpen(false);
    }
  }, [editor?.isFocused]);

  const onLinkOpen = () => {
    const previousUrl = editor?.getAttributes("link").href;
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
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();

      return setOpen(false);
    }

    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: link })
      .run();
    setOpen(false);
  };

  const embedLink = async () => {
    const { state } = editor;
    const { from, to } = state.selection;
    const selectedText = state.doc.textBetween(from, to, " ");

    if (!isValidLink(selectedText)) return;

    const { data } = await getMetaData({
      variables: {
        link: selectedText,
      },
    });

    if (!data) return;
    const metadata = data.linkPreview;
    editor.commands.setLinkEmbed({
      url: metadata.url,
      title: metadata.title,
      description: metadata.description,
      image: metadata.image,
      favicon: metadata.platform?.favicon,
    });
  };
  return (
    <div className={styles.link}>
      <button onClick={embedLink}>
        <Icon icon={faLink} size={15} />
      </button>
      {open && (
        <div className={styles.link__options}>
          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className={styles.link__field}
          />
          <button className={getBtnClass(true)} onClick={onLinkSave}>
            <Icon icon={faCheck} size={15} />
          </button>
        </div>
      )}
    </div>
  );
};

const ImageTool = ({ editor }: { editor: Editor }) => {
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] as File;
    editor
      ?.chain()
      .focus()
      .setImage({ src: URL.createObjectURL(file) })
      .run();

    const fileName = file.name;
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
        editor?.chain().focus().setImage({ src: url }).run();
      }
    });
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="file-upload" className={getBtnClass()}>
        <Icon icon={faImage} size={15} />
      </label>
      <input
        type="file"
        id="file-upload"
        multiple={false}
        onChange={onUpload}
      />
    </div>
  );
};

export default DocumentEditor;
