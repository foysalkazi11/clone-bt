import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCommentLines,
  faEllipsisV,
} from "@fortawesome/pro-regular-svg-icons";
import { faBookmark, faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import Link from "next/link";
import React, { Fragment } from "react";

const Stories = () => {
  return (
    <Fragment>
      <p className="my-4">325 Results</p>
      <ul className="grid grid-cols-3 gap-4">
        {[1, 2].map((item) => (
          <Story key={item} />
        ))}
      </ul>
    </Fragment>
  );
};

const Story = () => {
  return (
    <li className="border border-bg p-2 rounded-md">
      <Link href={"#"} className="h-20 ">
        <h4 className="text-sm text-fg-dark">
          BigTopa Virtual Spaces Platform
        </h4>
        <p className="text-xs text-fg-light my-2">
          To revolutionize virtual collaboration by creating adaptive spaces
          where teams and communities authentically connect, seamlessly
          collaborate, and meaningfully engage, fostering a sense of belonging
          and purpose in the digital realm.
        </p>
        <footer className="flex items-center">
          <span className="flex items-center gap-2 grow text-xs">
            <Icon icon={faBookmark} />
            THM - 1459
          </span>
          <Icon icon={faInfoCircle} className="mr-2" />
          <Icon icon={faCommentLines} className="mr-2" />
          <Icon icon={faEllipsisV} />
        </footer>
      </Link>
    </li>
  );
};

export default Stories;
