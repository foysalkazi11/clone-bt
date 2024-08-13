import { TFile } from "@atomic/molecules/Post/partials/File";
import { Content } from "@tiptap/react";

export type TModal = {
  image?: string;
  file?: TFile | null;
};
export type EModal = (context: Content) => void;
