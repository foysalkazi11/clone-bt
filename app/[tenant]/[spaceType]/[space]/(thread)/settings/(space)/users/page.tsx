import SpaceWrapper, { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";

const UserSettings = ({ params, searchParams }: PageProps) => {
  console.log(params, searchParams);

  return (
    <AdminWrapper padding="2rem 24rem 2rem 6rem">
      <div>UserSettings</div>
    </AdminWrapper>
  );
};

export default UserSettings;
