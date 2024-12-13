export interface IApp {
  id: string;
  name: string;
  image: string;
  url: string;
  description?: string;
}

export const GOOGLE_DRIVE: IApp = {
  id: "google-drive",
  name: "Google Drive",
  image:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Google_Drive_icon_%282020%29.svg/512px-Google_Drive_icon_%282020%29.svg.png",
  url: "/integration/google-drive",
  description:
    "Directly search google drive, post to stream and preview in document viewer.",
};

export const NOTION: IApp = {
  id: "notion",
  name: "Notion",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPHB9Xa7hoeksKmqc67pUKtLIgmDiinPf55w&s",
  url: `https://api.notion.com/v1/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_NOTION_CLIENT_ID}&response_type=code&owner=user&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_NOTION_REDIRECT_URI!)}`,
  description:
    "Notion is a versatile tool for note-taking, task management, and collaboration in one customizable workspace.",
};

const JIRA: IApp = {
  id: "jira",
  name: "Jira",
  image:
    "https://static-00.iconduck.com/assets.00/jira-icon-2048x2048-nmec2job.png",
  url: "",
};

const BLENDING: IApp = {
  id: "blending",
  name: "Blending Tracker",
  image: "https://development-bigtopa-bucket.s3.amazonaws.com/blending/logo",
  url: "",
};

const APPS: IApp[] = [GOOGLE_DRIVE, NOTION, JIRA, BLENDING];

export default APPS;
