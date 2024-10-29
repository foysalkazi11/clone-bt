'use client';

import { useContext } from 'react';
import PeekContext from "@av-meetup-react/contexts/peek/peek.context";

export const usePeek = () => {
  return useContext(PeekContext);
};

export const usePeekActions = () => {
  const { actions } = usePeek();
  return actions;
}

export const usePeekState = () => {
  const { state} = usePeek();
  return state;
}