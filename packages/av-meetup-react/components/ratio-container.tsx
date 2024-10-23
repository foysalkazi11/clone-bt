'use client'

import {
  type CSSProperties,
  type HTMLProps,
  type PropsWithChildren,
  useMemo,
} from 'react';

interface Ratio {
  width: number;
  height: number;
}

interface Props extends Pick<HTMLProps<HTMLDivElement>, 'style'> {
  ratio: string;
  height?: number;
  width?: number;
}

export function RatioContainer(props: PropsWithChildren<Props>) {
  const ratio: Ratio = useMemo(() => {
    if (props.ratio?.includes(':')) {
      const [width, height] = props.ratio.split(':').map(Number);
      if (
        !(
          Number.isNaN(width) ||
          Number.isNaN(height) ||
          height === 0 ||
          width === 0
        )
      ) {
        return {
          width: width as number,
          height: height as number,
        };
      }
    }
    return { width: 1, height: 1 };
  }, [props.ratio]);
  const containerStyle = useMemo<CSSProperties>(() => {
    const style: CSSProperties = props.style ?? {};
    if (props.width) {
      style.width = Math.floor(props.width);
      style.height = Math.floor((props.width * ratio.height) / ratio.width);
    } else if (props.height) {
      style.height = Math.floor(props.height);
      style.width = Math.floor((props.height * ratio.width) / ratio.height);
    }
    style.position = 'relative';
    style.overflow = 'hidden';
    return style;
  }, [props, ratio]);

  return (
    <div data-type="ratio-container" style={containerStyle}>
      {props.children}
    </div>
  );
}
