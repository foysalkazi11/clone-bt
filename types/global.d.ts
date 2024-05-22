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

  type TUserFilterCriteria = {
    filterCriteria: string;
    value: string | JoinDateFilterObject;
  };

  interface PageProps {
    params?: any;
    searchParams?: any;
  }

  type ObjValidationTypeByNumber = {
    value: number;
    message: string;
  };
  type ObjValidationTypeByString = {
    value: string;
    message: string;
  };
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

  type TDropdownListObj = { label: string; value: string; [key: string]: string };

  type CityInfoType = {
    name: string;
    lat: string;
    lng: string;
    country: string;
    admin1: string;
    admin2: string;
  };
}

export {};
