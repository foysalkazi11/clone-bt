import { TFile } from "@atomic/molecules/Post/partials/File";

export type TModal = {
  image?: string;
  file?: TFile | null;
};
export type EModal = (context: TModal) => void;
