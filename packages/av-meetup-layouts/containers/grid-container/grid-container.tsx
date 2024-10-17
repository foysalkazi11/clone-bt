import { createRef, HTMLProps, PropsWithoutRef, PureComponent } from "react";
import {
  defaultState,
  GridContainerContext,
  GridContainerState,
} from "@av-meetup-layouts/containers/grid-container/grid-context";

interface Props extends PropsWithoutRef<HTMLProps<HTMLDivElement>> {
  totalItems: number;
}

export class GridContainer extends PureComponent<Props, GridContainerState> {
  state: GridContainerState = defaultState;
  ref = createRef<HTMLDivElement>();
  resizeObserver: ResizeObserver;

  constructor(props: Props) {
    super(props);
    this.resizeObserver = new ResizeObserver(this.resizeObserverCallback);
  }

  componentDidMount() {
    if (this.ref.current) {
      this.calculateGrid();
      this.resizeObserver.observe(this.ref.current);
    }
  }

  componentDidUpdate(prevProps: Readonly<Props>) {
    if (this.props.totalItems !== prevProps.totalItems) {
      this.calculateGrid();
    }
  }

  componentWillUnmount() {
    this.resizeObserver.disconnect();
  }

  resizeObserverCallback = () => {
    this.calculateGrid();
  };

  parseRatio(ratioString: string) {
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
  }

  calculateGrid() {
    if (!this.ref.current) return;

    const { width: aspectWidth, height: aspectHeight } =
      this.parseRatio("16:9");

    const totalItems = this.props.totalItems;
    const clientWidth = this.ref.current.clientWidth;
    const clientHeight = this.ref.current.clientHeight;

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

    this.setState({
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
    });
  }

  render() {
    const { children, totalItems, ...restProps } = this.props;
    return (
      <GridContainerContext.Provider value={this.state}>
        <div ref={this.ref} data-total-items={totalItems} {...restProps}>
          {children}
        </div>
      </GridContainerContext.Provider>
    );
  }
}
