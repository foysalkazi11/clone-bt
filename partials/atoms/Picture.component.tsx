import React, { useRef, useEffect, InputHTMLAttributes } from "react";

interface PictureProps extends InputHTMLAttributes<HTMLImageElement> {
  onLoads?: (el: HTMLImageElement | null) => void;
  onErrors?: (el: HTMLImageElement | null) => void;
}
const Picture = (props: PictureProps) => {
  const { src, alt, onLoads, onErrors, ...imgProps } = props;
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.src = src;

    img.onload = () => {
      onLoads && onLoads(imgRef.current);
    };

    img.onerror = () => {
      onErrors && onErrors(imgRef.current);
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [onErrors, onLoads, src]);

  if (!src) return null;

  return (
    <img style={{ display: "none" }} ref={imgRef} alt={alt} {...imgProps} />
  );
};

export default Picture;
