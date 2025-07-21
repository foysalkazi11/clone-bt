import {
  ComponentType,
  CSSProperties,
  ReactElement,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ListUtility } from "./list.utility";
import { ListRenderItem } from "./types";
import { ListItem } from "./list-item";

interface Props<ItemT> {
  data: ArrayLike<ItemT> | null | undefined;
  style?: CSSProperties | undefined;
  className?: string | undefined;
  onRefresh?: (() => void) | null | undefined;
  refreshing?: boolean | null | undefined;
  horizontal?: boolean | null | undefined;
  RenderItem: ListRenderItem<ItemT> | null | undefined;
  RenderItemStyle?: CSSProperties | undefined;
  RenderItemClassName?: string | undefined;
  ListHeaderComponent?: ComponentType<any> | ReactElement | null | undefined;
  ListHeaderComponentStyle?: CSSProperties | undefined;
  ListHeaderComponentClassName?: string | undefined;
  ListFooterComponent?: ComponentType<any> | ReactElement | null | undefined;
  ListFooterComponentStyle?: CSSProperties | undefined;
  ListFooterComponentClassName?: string | undefined;
  ItemSeparatorComponent?: ComponentType<any> | null | undefined;
  ListEmptyComponent?: ComponentType<any> | ReactElement | null | undefined;
  onEndReached?:
    | ((info: { distanceFromEnd: number }) => void)
    | null
    | undefined;
  onEndReachedThreshold?: number | null | undefined;
}

export function List(props: Props<any>) {
  const {
    data,
    RenderItemClassName,
    RenderItem,
    RenderItemStyle,
    horizontal,
    style,
    className,
    ListHeaderComponent,
    ListHeaderComponentStyle,
    ListHeaderComponentClassName,
    ListFooterComponent,
    ListFooterComponentStyle,
    ListFooterComponentClassName,
    ListEmptyComponent,
    ItemSeparatorComponent,
  } = props;
  const ref = useRef<HTMLDivElement>(null);
  const [intersectionObserver, setIntersectionObserver] = useState<
    IntersectionObserver | undefined
  >(undefined);

  const intersectionObserverCallback = useRef(
    (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      console.log(entries, observer);
    },
  );

  const isEmpty = useMemo(() => ListUtility.isEmpty(data), [data]);
  const lastIndex = useMemo(() => (data?.length ?? 0) - 1, [data]);

  useEffect(() => {
    if (!ref.current) return;
    const options: IntersectionObserverInit = {
      root: ref.current,
      rootMargin: "0px",
      threshold: 1.0,
    };
    setIntersectionObserver(
      new IntersectionObserver(intersectionObserverCallback.current, options),
    );
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        display: "flex",
        flexDirection: horizontal ? "row" : "column",
        overflowX: horizontal ? "auto" : "hidden",
        overflowY: horizontal ? "hidden" : "auto",
        ...style,
      }}
    >
      {ListHeaderComponent && (
        <div
          className={ListHeaderComponentClassName}
          style={ListHeaderComponentStyle}
        >
          {ListUtility.renderComponent(ListHeaderComponent)}
        </div>
      )}
      {isEmpty &&
        ListEmptyComponent &&
        ListUtility.renderComponent(ListEmptyComponent)}

      {!isEmpty &&
        Array.from(data!).map((item, index) => (
          <ListItem
            observer={intersectionObserver}
            item={item}
            index={index}
            lastIndex={lastIndex}
            Render={RenderItem}
            style={RenderItemStyle}
            className={RenderItemClassName}
            SeparatorComponent={ItemSeparatorComponent}
            key={index}
          />
        ))}
      {ListFooterComponent && (
        <div
          className={ListFooterComponentClassName}
          style={ListFooterComponentStyle}
        >
          {ListUtility.renderComponent(ListFooterComponent)}
        </div>
      )}
    </div>
  );
}
