import { Dispatch as SetState, SetStateAction } from "react";

declare global {
  type Dispatch<T> = SetState<SetStateAction<T>>;
  type Ref<T> = React.MutableRefObject<T>;
  type Size = number | `${number}${"px" | "rem" | "%"}`;
  interface Image {
    __typename?: string;
    hash?: string;
    url?: string;
  }
  interface ImageType {
    image: string;
    default: boolean;
    hash?: string;
    url?: string;
  }
  interface TopIngredient {
    quantity?: number;
    label?: string;
    icon?: string;
  }
}

export {};
