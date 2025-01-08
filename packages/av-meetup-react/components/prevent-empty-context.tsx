import { Context, PropsWithChildren, useContext } from "react";

interface Props {
  context: Context<any>;
}
export function PreventEmptyContext(props: PropsWithChildren<Props>) {
  const contextValue = useContext(props.context);
  if (contextValue === undefined) {
    return <></>;
  }
  return props.children;
}
