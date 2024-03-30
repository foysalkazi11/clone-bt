import { Dispatch as SetState, SetStateAction } from "react";

declare global {
  type Dispatch<T> = SetState<SetStateAction<T>>;
  type Ref<T> = React.MutableRefObject<T>;
  type Size = number | `${number}${"px" | "rem" | "%"}`;
  interface Image {
    __typename?: any;
    hash?: string;
    url?: string;
  }
  interface ImageType {
    image: string;
    default: boolean;
    hash?: string;
    url?: string;
  }
  type Option = {
    id: string;
    value: string;
  };
  interface Params {
    tenant: string;
    spaceType: string;
    space: string;
  }

  type TUserFilterCriteria = {
    filterCriteria: string;
    value:
      | string
      | {
          after?: String;

          at?: String;

          before?: String;

          between?: { from: string; to: string };
        };
  };
}

export {};
