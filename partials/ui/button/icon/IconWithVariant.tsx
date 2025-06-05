import {
  FontAwesomeIcon,
  FontAwesomeIconProps,
} from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

interface IconWithVariantProps extends Partial<FontAwesomeIconProps> {
  regular: TFontawesomeIcon;
  hover: TFontawesomeIcon;
  className?: string;
  btnClassName?: string;
  onClick?: (e: React.MouseEvent) => void;
}
const IconWithVariant = (props: IconWithVariantProps) => {
  const { regular, hover, onClick, ...fontAwesomeProps } = props;
  const [isHover, setIsHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <FontAwesomeIcon icon={isHover ? hover : regular} {...fontAwesomeProps} />
    </button>
  );
};

export default IconWithVariant;
