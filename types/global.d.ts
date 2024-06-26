import { Dispatch as SetState, SetStateAction } from "react";
import { JoinDateFilterObject } from "@type/graphql";
import { TSpaceType } from "data/menu";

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
    spaceType: TSpaceType;
    space: string;
  }

  interface SearchParams {
    // Slug of room
    room?: string;
    // For retrieving message for only that user
    userId?: string;
    // For displaying user name instantly into thread header
    userName?: string;
    // Message id of the pointed message
    pointer?: string;
  }

  type TUserFilterCriteria = {
    filterCriteria: string;
    value: string | JoinDateFilterObject;
  };

  interface PageProps {
    params?: any;
    searchParams?: any;
  }
}

export {};
