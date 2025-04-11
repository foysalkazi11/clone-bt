import React from "react";

const ToolboxLayout = (props: React.PropsWithChildren) => {
  return (
    <main className="bg-white border border-bor-regular">{props.children}</main>
  );
};

export default ToolboxLayout;
