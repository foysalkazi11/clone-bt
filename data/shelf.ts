import {
  faBtHub,
  faFullFlow,
  faSpacesSolid,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import {
  faTimesCircle,
  faArrowCircleUp,
  faArrowCircleDown,
  faDoorOpen,
  faWebcam,
} from "@fortawesome/pro-light-svg-icons";
import { ArchiveTypeEnum, ShelfTypeEnum } from "@type/graphql";

export const ARCHIVE_TYPE = [
  { id: "No Flow", value: ArchiveTypeEnum.NoFlow },
  { id: "Flow Down", value: ArchiveTypeEnum.FlowDown },
  { id: "Flow Up", value: ArchiveTypeEnum.FlowUp },
  { id: "Full Flow", value: ArchiveTypeEnum.FullFlow },
];

export const FlowDict: { [key: string]: TFontawesomeIcon | null } = {
  [ArchiveTypeEnum.NoFlow]: faTimesCircle,
  [ArchiveTypeEnum.FlowUp]: faArrowCircleUp,
  [ArchiveTypeEnum.FlowDown]: faArrowCircleDown,
  [ArchiveTypeEnum.FullFlow]: faFullFlow,
};

export const IconDict: { [key: string]: TFontawesomeIcon } = {
  [ShelfTypeEnum.Hub]: faBtHub,
  [ShelfTypeEnum.Space]: faSpacesSolid,
  [ShelfTypeEnum.Room]: faDoorOpen,
  [ShelfTypeEnum.Meet]: faWebcam,
};
