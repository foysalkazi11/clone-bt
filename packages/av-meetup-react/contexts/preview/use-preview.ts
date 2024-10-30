'use client';

import { useContext } from 'react';
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";

export const usePreview = () => {
  return useContext(PreviewContext);
};

export const usePreviewActions = () => {
  const { actions } = usePreview();
  return actions;
};

export const usePreviewState = () => {
  const { state } = usePreview();
  return state;
};
