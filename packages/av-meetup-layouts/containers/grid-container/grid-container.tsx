import {
  HTMLProps,
  PropsWithoutRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  defaultState,
  GridContainerContext,
} from "@av-meetup-layouts/containers/grid-container/grid-context";

interface Props extends PropsWithoutRef<HTMLProps<HTMLDivElement>> {
  totalItems: number;
}

function GridContainer(props: Props) {
  const { children, totalItems, ...restProps } = props;
  const [container, setContainer] = useState<{ width: number; height: number }>(
    defaultState.container,
  );

  const ref = useRef<HTMLDivElement | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    if (!ref.current) {
      return () => {};
    }

    const resizeHandler = (entries: ResizeObserverEntry[]) => {
      const entry = entries.find((item) => ref.current === item.target);
      if (entry) {
        const { width, height } = entry.contentRect;
        setContainer({ width, height });
      }
    };

    const calculateContainer = () => {
      if (ref.current) {
        const clientWidth = ref.current.clientWidth;
        const clientHeight = ref.current.clientHeight;
        setContainer({ width: clientWidth, height: clientHeight });
      }
    };

    if (ref.current) {
      calculateContainer();
      resizeObserverRef.current = new ResizeObserver(resizeHandler);
      resizeObserverRef.current.observe(ref.current);
    }

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
    };
  }, [setContainer]);

  const parseRatio = useCallback((ratioString: string) => {
    if (ratioString && ratioString.includes(":")) {
      const [width, height] = ratioString.split(":").map(Number);
      if (!(isNaN(width) || isNaN(height) || height === 0 || width === 0)) {
        return {
          width: width,
          height: height,
        };
      }
    }
    return {
      width: 16,
      height: 9,
    };
  }, []);

  const state = useMemo(() => {
    const { width: aspectWidth, height: aspectHeight } = parseRatio("16:9");
    const clientWidth = container.width;
    const clientHeight = container.height;

    let bestRows = 0;
    let bestCols = 0;
    let bestItemWidth = 0;
    let bestItemHeight = 0;
    let bestAreaUsage = 0;

    // Try different numbers of columns
    for (let cols = 1; cols <= totalItems; cols++) {
      // Calculate the width of each item based on the number of columns
      const itemWidth = clientWidth / cols;
      // Calculate the corresponding height to maintain the given aspect ratio
      const itemHeight = (itemWidth * aspectHeight) / aspectWidth;
      // Calculate how many rows are needed
      const rows = Math.ceil(totalItems / cols);

      // Check if the calculated rows and height fit into the container
      if (itemHeight * rows <= clientHeight) {
        // Calculate how much space is used
        const areaUsage = itemWidth * itemHeight * totalItems;
        if (areaUsage > bestAreaUsage) {
          bestAreaUsage = areaUsage;
          bestRows = rows;
          bestCols = cols;
          bestItemWidth = itemWidth;
          bestItemHeight = itemHeight;
        }
      }
    }
    return {
      container: {
        width: clientWidth,
        height: clientHeight,
      },
      item: {
        width: bestItemWidth,
        height: bestItemHeight,
      },
      rows: bestRows,
      cols: bestCols,
    };
  }, [container, parseRatio, totalItems]);

  return (
    <GridContainerContext.Provider value={state}>
      <div ref={ref} data-total-items={totalItems} {...restProps}>
        {children}
      </div>
    </GridContainerContext.Provider>
  );
}
