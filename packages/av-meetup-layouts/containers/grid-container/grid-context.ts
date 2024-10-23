import { createContext } from 'react';

export interface Dimensions {
  width: number;
  height: number;
}

export interface GridContainerState {
  container: Dimensions;
  item: Dimensions;
  rows: number;
  cols: number;
}

export const defaultState: GridContainerState = {
  container: { width: 1920, height: 1080 },
  item: { width: 320, height: 180 },
  rows: 6,
  cols: 6,
};

export const GridContainerContext =
  createContext<GridContainerState>(defaultState);
