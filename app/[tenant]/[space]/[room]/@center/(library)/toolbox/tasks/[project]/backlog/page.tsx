"use client";

import React, { Fragment } from "react";
import Sprint from "./partials/Sprint";

const BacklogPanel = () => {
  return (
    <ul className="m-4">
      <li>
        <Sprint />
      </li>
    </ul>
  );
};

export default BacklogPanel;
