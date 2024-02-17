import { TSpace, TSpaceAction, space } from "app/[tenant]/(application)/layout.reducer";
import { createContext } from "react";

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}

const SpaceContext = createContext<ISpaceContext>({ state: space, dispatch: () => {} });

export default SpaceContext;
