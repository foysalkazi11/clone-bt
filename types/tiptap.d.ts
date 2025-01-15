import "@tiptap/core";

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
  }

  interface Commands<ReturnType> {
    linkEmbed: {
      setLinkEmbed: (metadata: TiptapLink) => ReturnType;
    };
    resizableImage: {
      setResizableImage: (metadata: TiptapImage) => ReturnType;
    };
  }
}
