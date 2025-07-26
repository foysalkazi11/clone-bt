import { ReactElement } from "react";

export interface ListRenderItemInfo<ItemT> {
  item: ItemT;
  index: number;
}

export type ListRenderItem<ItemT> = (
  info: ListRenderItemInfo<ItemT>,
) => ReactElement | null;
