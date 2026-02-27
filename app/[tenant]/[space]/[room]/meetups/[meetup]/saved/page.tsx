import SavedPage from "@atomic/pages/saved/page";
import React, { use } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";

const Saved = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  return <SavedPage {...params} />;
};

export default Saved;
