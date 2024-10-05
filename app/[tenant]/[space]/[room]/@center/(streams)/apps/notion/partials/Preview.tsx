"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { NOTION } from "data/apps";
import React, { Fragment } from "react";
import { NotionRenderer } from "react-notion-x";

const Preview = ({ recordMap }: { recordMap: any }) => {
  if (!recordMap) return <h2>Fetching...</h2>;
  console.log(recordMap);
  return (
    <Fragment>
      <Actionbar title={NOTION.name} image={NOTION.image} onBack={() => ""}>
        <IconButton icon={faPlus} />
      </Actionbar>
      <NotionRenderer recordMap={recordMap} fullPage={true} darkMode={false} />
    </Fragment>
  );
};

export default Preview;
