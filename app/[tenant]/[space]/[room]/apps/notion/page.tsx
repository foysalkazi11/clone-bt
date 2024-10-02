"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";
import usePages from "./hooks/usePages";

const NotionApps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const pages = usePages();
  return (
    <Fragment>
      <Actionbar hasSearch title="Apps">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
        <IconButton icon={faPlus} />
      </Actionbar>
      <section></section>
    </Fragment>
  );
};

export default NotionApps;

// ngrok http --url=hugely-closing-haddock.ngrok-free.app 3000
