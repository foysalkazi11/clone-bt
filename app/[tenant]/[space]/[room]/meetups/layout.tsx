"use client";

import { CreateAndViewMeetupProvider } from "context/CreateAndViewMeetupList.context";

const CreateAndViewMeetupLayout = (props: React.PropsWithChildren) => {
  const { children } = props;

  return <CreateAndViewMeetupProvider>{children}</CreateAndViewMeetupProvider>;
};

export default CreateAndViewMeetupLayout;
