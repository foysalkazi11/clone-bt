import React, { CSSProperties, ReactElement } from "react";
import styles from "./Skeleton.module.scss";

const defaultEnableAnimation = true;

export interface SkeletonProps extends SkeletonStyleProps {
  /* No of lines*/
  line?: number;
  /* Custom classname for each skeleton element*/
  className?: string;
  /* Custom classname for skeleton wrapper */
  containerClassName?: string;
  /* To determine if the element is circular */
  circle?: boolean;
  /* Custom styling for the skeleton */
  style?: CSSProperties;
}

export function Skeleton({
  line = 1,
  className: customClassName,
  containerClassName,
  circle = false,
  style: styleProp,
  ...originalPropsStyleOptions
}: SkeletonProps): ReactElement {
  const propsStyleOptions = { ...originalPropsStyleOptions };

  /* DO NOT overwrite style options from the context if `propsStyleOptions` has properties explicity set to undefined */
  for (const [key, value] of Object.entries(originalPropsStyleOptions)) {
    if (typeof value === "undefined") {
      delete propsStyleOptions[key as keyof typeof propsStyleOptions];
    }
  }

  // Resetting default styles and props
  const styleOptions = {
    ...propsStyleOptions,
    circle,
  };
  const style = {
    ...styleProp,
    ...styleOptionsToCssProperties(styleOptions),
  };

  let className = styles.skeleton;
  if (customClassName) className += ` ${customClassName}`;

  const inline = styleOptions.inline ?? false;

  // Rendering skeleton elements
  const elements: ReactElement[] = [];
  const countCeil = Math.ceil(line);
  for (let i = 0; i < countCeil; i++) {
    let thisStyle = style;

    /* For fractional line number value, i.e: 3.5. In that case there would be 3 full width line and a half line width skeleton */
    if (countCeil > line && i === countCeil - 1) {
      const width = thisStyle.width ?? "100%";

      const fractionalPart = line % 1;
      const fractionalWidth = typeof width === "number" ? width * fractionalPart : `calc(${width} * ${fractionalPart})`;

      thisStyle = { ...thisStyle, width: fractionalWidth };
    }

    const skeletonSpan = (
      <span className={className} style={thisStyle} key={i}>
        &zwnj;
      </span>
    );

    if (inline) {
      elements.push(skeletonSpan);
    } else {
      /* If there are multilines, add a <br /> between each line */
      elements.push(
        <React.Fragment key={i}>
          {skeletonSpan}
          <br />
        </React.Fragment>,
      );
    }
  }

  return (
    <span
      className={containerClassName}
      aria-live="polite"
      aria-busy={styleOptions.enableAnimation ?? defaultEnableAnimation}
    >
      {elements}
    </span>
  );
}

export interface SkeletonStyleProps {
  baseColor?: string;
  highlightColor?: string;

  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  inline?: boolean;

  duration?: number;
  enableAnimation?: boolean;
}
function styleOptionsToCssProperties({
  baseColor,
  highlightColor,

  width,
  height,
  borderRadius,
  circle,

  duration,
  enableAnimation = defaultEnableAnimation,
}: SkeletonStyleProps & { circle: boolean }): CSSProperties & Record<`--${string}`, string> {
  const style: ReturnType<typeof styleOptionsToCssProperties> = {};

  if (typeof duration === "number") style["--animation-duration"] = `${duration}s`;
  if (!enableAnimation) style["--pseudo-element-display"] = "none";

  if (typeof width === "string" || typeof width === "number") style.width = width;
  if (typeof height === "string" || typeof height === "number") style.height = height;

  if (typeof borderRadius === "string" || typeof borderRadius === "number") style.borderRadius = borderRadius;

  if (circle) style.borderRadius = "50%";

  if (typeof baseColor !== "undefined") style["--base-color"] = baseColor;
  if (typeof highlightColor !== "undefined") style["--highlight-color"] = highlightColor;

  return style;
}
