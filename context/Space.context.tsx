import { TSpace, TSpaceAction, DefaultSpace } from "app/[tenant]/[spaceType]/[space]/layout.reducer";
import { createContext } from "react";

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}

const SpaceContext = createContext<ISpaceContext>({ state: DefaultSpace, dispatch: () => {} });

export default SpaceContext;
