import { DefaultSpace, TSpace, TSpaceAction } from "app/[tenant]/[space]/layout.reducer";
import { createContext } from "react";

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}

const SpaceContext = createContext<ISpaceContext>({ state: DefaultSpace, dispatch: () => {} });

export default SpaceContext;
