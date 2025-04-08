import Icon from "@atomic/atoms/Icon/Icon.component";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";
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
      trigger="click"
      placement="top-start"
      visible={show}
      content={show && <Options active={type} onChange={onChange} />}
      onClickOutside={() => setShow(false)}
    >
      <button
        type="button"
        className="rounded-sm hover:bg-gray-100 flex justify-center items-center gap-1 w-10 py-1 mr-1"
        onClick={() => setShow(true)}
      >
        <Icon icon={ISSUE_TYPES[type].icon} color={ISSUE_TYPES[type].color} />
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
      {Object.entries(ISSUE_TYPES).map(([key, value]) => {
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
