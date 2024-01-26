import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";
import Mention from "./partials/Mention.component";

const Mentions = () => {
  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Mentions">
          <IconButton icon={faSearch} />
        </Actionbar>
        {[...new Array(10)].map((_, i) => (
          <Mention key={i} />
        ))}
      </div>
    </SpaceWrapper>
  );
};

export default Mentions;
