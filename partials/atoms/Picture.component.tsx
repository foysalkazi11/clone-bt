import React, { useRef, useEffect, InputHTMLAttributes } from "react";

const Picture: React.FC<InputHTMLAttributes<HTMLImageElement>> = (props) => {
  const { src, alt, ...imgProps } = props;
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.src = src;

    img.onload = () => {
      if (imgRef.current) {
        imgRef.current.src = src;
        imgRef.current.style.display = "block";
      }
    };

    img.onerror = () => {
      if (imgRef.current) {
        imgRef.current.style.display = "none";
      }
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  if (!src) return null;

  return (
    <img style={{ display: "none" }} ref={imgRef} alt={alt} {...imgProps} />
  );
};

export default Picture;
