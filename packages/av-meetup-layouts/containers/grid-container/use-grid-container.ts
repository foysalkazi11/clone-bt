import { useContext } from 'react';
import { GridContainerContext } from './grid-context';

export function useGridContainer() {
  return useContext(GridContainerContext);
}
