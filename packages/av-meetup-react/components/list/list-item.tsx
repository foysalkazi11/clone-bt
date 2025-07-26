import {
  ComponentType,
  Fragment,
  HTMLProps,
  PropsWithChildren,
  useEffect,
  useRef,
} from "react";
import { ListRenderItem } from "./types";
import { ListUtility } from "./list.utility";

interface Props<ItemT> extends HTMLProps<HTMLSpanElement> {
  observer: IntersectionObserver | undefined;
  item: ItemT;
  index: number;
  lastIndex: number;
  SeparatorComponent?: ComponentType<any> | null | undefined;
  Render: ListRenderItem<ItemT> | null | undefined;
}

export function ListItem(props: PropsWithChildren<Props<any>>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !props.observer) return;

    props.observer.observe(node);
    return () => {
      props.observer?.unobserve(node);
    };
  }, [props.observer]);

  if (!props.Render) return <Fragment />;

  return (
    <div ref={ref} data-index={props.index}>
      {props.Render({ item: props.item, index: props.index })}
      {props.SeparatorComponent &&
        props.index < props.lastIndex &&
        ListUtility.renderComponent(props.SeparatorComponent)}
    </div>
  );
}
