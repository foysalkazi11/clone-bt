import { TFile } from "@atomic/molecules/Post/partials/File";
import { ContentFragment } from "@type/graphql";

export type TModal = {
  image?: string;
  file?: TFile | null;
};
export type EModal = (context: ContentFragment) => void;
