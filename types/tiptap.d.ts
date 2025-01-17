import "@tiptap/core";
import { CSSProperties } from "react";

declare module "@tiptap/core" {
  interface ITiptapLink {
    title: string;
    description: string;
    image: string;
    url: string;
    favicon: string;
  }

  interface ITiptapImage {
    src: string;
    alt: string;
    alignment: CSSProperties["textAlign"];
    width: string;
    file?: File;
  }

  interface Commands<ReturnType> {
    linkEmbed: {
      setLinkEmbed: (metadata: TiptapLink) => ReturnType;
    };
    setImage: {
      setImageEmbed: (metadata: TiptapImage) => ReturnType;
    };
  }
}
