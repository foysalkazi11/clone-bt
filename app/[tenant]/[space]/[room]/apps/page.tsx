"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";

const AppsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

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
      <section>
        <div>
          <p>Notion</p>
          <a href="https://api.notion.com/v1/oauth/authorize?client_id=10ad872b-594c-80e4-840c-0037d873e332&response_type=code&owner=user&redirect_uri=https%3A%2F%2Fhugely-closing-haddock.ngrok-free.app%2Fintegration%2Fnotion">
            Add to Notion
          </a>
        </div>
      </section>
    </Fragment>
  );
};

export default AppsPage;
