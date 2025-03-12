import { Dispatch as SetState, SetStateAction } from "react";
import {
  GetAllMediaDataByArchiveId,
  JoinDateFilterObject,
} from "@type/graphql";
import { TSpaceType } from "data/menu";
import { IconDefinition as CustomIconDefinition } from "node_modules/@awesome.me/kit-9001a4104b/icons/modules/icon-types";
import { IconDefinition as CoreIconDefinition } from "@fortawesome/fontawesome-svg-core";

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
  type Params = {
    tenant: string;
    spaceType: TSpaceType;
    space: string;
    room: string;
    meetup: string;
    breakoutRoom: string;
    profile: string;
    chat: string;
  };

  type TUserFilterCriteria = {
    filterCriteria: string;
    value: string | JoinDateFilterObject;
  };

  interface PageProps {
    searchParams?: any;
    params?: any;
    // children?: React.ReactNode; // build error day -> Property 'children' is incompatible with index signature.
  }

  type InputValidationObjType = {
    required?: boolean | string;
    min?: number | ObjValidationTypeByNumber;
    max?: number | ObjValidationTypeByNumber;
    minLength?: number | ObjValidationTypeByNumber;
    maxLength?: number | ObjValidationTypeByNumber;
    pattern?: string | ObjValidationTypeByString;
    validate?: (value: any) => boolean | string;
    valueAsNumber?: boolean;
    valueAsDate?: boolean;
    disabled?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };

  interface Account {
    accountId: string;
    appName: string;
    isExpired?: boolean;
  }
  type FrameMessage = {
    type: "Notion" | "Google_Drive";
    error: any | null;
    data: Account | null;
    success: boolean;
  };

  type TFontawesomeIcon = CustomIconDefinition | CoreIconDefinition;
}

interface Content {
  _id: string;
  name: string;
  url: string;
  image: string;
  imageHash: string;
  mediaType: MediaType;
  location: string;
  size: number;
  downloadLink: string;
  spaceInfo: ID;
  roomInfo: ID;
  senderInfo: ID;
  createdAt: string;
  modifiedAt: string;
}
