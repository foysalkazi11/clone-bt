import React from "react";
import { Grid, List } from "./View.component";
let numbers = Array.from({ length: 10 }, (_, i) => i + 1);

export const GridSkeleton = () => {
  return (
    <>
      {numbers.map((number) => (
        <Grid.Skeleton key={number} />
      ))}
    </>
  );
};
export const ListSkeleton = () => {
  return (
    <>
      {numbers.map((number) => (
        <List.Skeleton key={number} />
      ))}
    </>
  );
};
