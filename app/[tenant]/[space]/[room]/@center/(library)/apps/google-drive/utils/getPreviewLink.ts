function getPreviewLink(url: string): string {
  if (!url.includes("google.com")) return url;

  const baseUrl = url.replace(/\/(edit|view|preview)(\?.*)?$/, "");

  // Check if the URL is for a Google Form
  if (url.includes("/forms/d/")) return `${baseUrl}/viewform?embedded=true`;

  return `${baseUrl}/preview`;
}

export default getPreviewLink;
