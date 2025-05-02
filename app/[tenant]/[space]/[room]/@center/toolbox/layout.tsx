import React from "react";

const ToolboxLayout = (props: React.PropsWithChildren) => {
  return (
    <main className="box-border bg-white border border-bor-regular">
      {props.children}
    </main>
  );
};

export default ToolboxLayout;
