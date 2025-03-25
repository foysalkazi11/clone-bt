import Icon from "@atomic/atoms/Icon/Icon.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import {
  faBookBookmark,
  faBug,
  faCheckCircle,
  faChevronDown,
  faHouseMedical,
  faMountain,
  faSquareCheck,
} from "@fortawesome/pro-solid-svg-icons";
import { IssueEnum } from "@type/graphql";
import TippyTooltip, { TippyPopover } from "library/tippy";
import React, { useState } from "react";

interface TaskTypeSelect {
  type: IssueEnum;
  onTypeChange: (task: IssueEnum) => void;
}
const TaskTypeSelect = (props: TaskTypeSelect) => {
  const { type, onTypeChange } = props;
  const [show, setShow] = useState(false);
  const onChange = (task: IssueEnum) => {
    onTypeChange(task);
    setShow(false);
  };
  return (
    <TippyPopover
      interactive
      placement="top-start"
      visible={show}
      content={show && <Options active={type} onChange={onChange} />}
      onClickOutside={() => setShow(false)}
    >
      <button
        className="rounded-sm hover:bg-gray-100 flex justify-center items-center gap-1 w-10 py-1 mr-1"
        onClick={() => setShow(true)}
      >
        <Icon
          icon={TASK_DICTIONARY[type].icon}
          color={TASK_DICTIONARY[type].color}
        />
        <Icon icon={faChevronDown} size={10} />
      </button>
    </TippyPopover>
  );
};

export default TaskTypeSelect;

const Options = ({
  active,
  onChange,
}: {
  active: IssueEnum;
  onChange: (task: IssueEnum) => void;
}) => {
  return (
    <ul className="bg-white w-28 py-2 shadow-md">
      {Object.entries(TASK_DICTIONARY).map(([key, value]) => {
        return (
          <li
            key={key}
            className="text-sm py-1 px-2 hover:bg-gray-100 border-l-2 border-transparent hover:border-primary"
            onClick={() => onChange(key as IssueEnum)}
          >
            <Icon icon={value.icon} color={value.color} className="mr-2" />
            {value.label}
          </li>
        );
      })}
    </ul>
  );
};

type TaskDictionary = {
  [key in IssueEnum]: {
    label: string;
    icon: TFontawesomeIcon;
    color: string;
  };
};

const TASK_DICTIONARY: TaskDictionary = {
  [IssueEnum.Task]: {
    label: "Task",
    icon: faSquareCheck,
    color: "#759CE7",
  },
  [IssueEnum.Bug]: {
    label: "Bug",
    icon: faBug,
    color: "#EF4444",
  },
  [IssueEnum.Story]: {
    label: "Story",
    icon: faBookBookmark,
    color: "#AA8AB8",
  },
  [IssueEnum.Epic]: {
    label: "Epic",
    icon: faMountain,
    color: "#FB8946",
  },
  [IssueEnum.Subtask]: {
    label: "Subtask",
    icon: faCheckCircle,
    color: "#57B3A8",
  },
};
