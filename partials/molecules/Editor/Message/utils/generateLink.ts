function generateMessageOfLink(link: string) {
  const docContent = {
    type: "doc",
    content: [
      {
        type: "paragraph",
        attrs: {
          textAlign: "left",
        },
        content: [
          {
            type: "text",
            marks: [
              {
                type: "link",
                attrs: {
                  href: link,
                  target: "_blank",
                  rel: "noopener noreferrer nofollow",
                },
              },
            ],
            text: link,
          },
        ],
      },
    ],
  };

  return JSON.stringify(docContent);
}

export default generateMessageOfLink;
