import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import getColor from "utils/colors/getColor";
import React, { CSSProperties, InputHTMLAttributes, forwardRef } from "react";

import styles from "./IconButton.module.scss";

export const IconButtonVariants = [
  "outline",
  "fade",
  "white",
  "primary",
  "secondary",
  "secondaryLight",
  "gray",
  "none",
] as const;

export interface IconButtonProps {
  /** Different icon style for different variant */
  variant?: (typeof IconButtonVariants)[number];
  /** Background color for the button; Must be in hexa code. i.e #eee | #333 */
  color?: "primary" | "secondary" | "white" | `#${string}` | string;
  /** Type of button i.e "button" | "submit" | "reset" */
  type?: "button" | "submit" | "reset";
  /** Size for the button. i.e "1.2500rem"|"20px"|20 */
  size?: Size;
  /** Fontawesome icon */
  icon?: TFontawesomeIcon;
  /** Size for the icon*/
  iconSize?: Size;
  /** Color for the icon; Must be in hexa code. i.e #eee | #333 */
  iconColor?: "primary" | "secondary" | "white" | "gray" | string;
  /** For accessibility and testing */
  title?: string;
  active?: boolean;
  /** To make the icon button disabled */
  disabled?: boolean;
  /** Custom styling for Iconbutton */
  style?: CSSProperties;
  /** Custom classname for Iconbutton */
  className?: string;
  /** If the Icon is image element then we need to pass it as children */
  children?: React.ReactNode;
  /** Events on clicking the button */
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => any;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (props, ref) => {
    let {
      variant = "fade",
      title,
      size,
      style,
      color,
      icon,
      iconSize,
      iconColor,
      className,
      onClick,
      active,
      disabled,
      children,
      type,
    } = props;

    let variantClass: string = "";
    switch (variant) {
      case "outline":
        variantClass = styles["btn-icon-outline"];
        break;
      case "fade":
        variantClass = styles["btn-icon-fade"];
        break;
      case "gray":
        variantClass = styles["btn-icon-gray"];
        break;
      case "white":
        variantClass = styles["btn-icon-white"];
        break;
      case "primary":
        variantClass = styles["btn-icon-primary"];
        break;
      case "secondary":
        variantClass = styles["btn-icon-secondary"];
      case "secondaryLight":
        variantClass = styles["btn-icon-secondary-light"];
        break;
    }

    return (
      <button
        ref={ref}
        type={type}
        aria-label={title}
        title={title}
        className={`${className} ${variantClass} ${active ? styles["btn-icon-active"] : ""} ${
          disabled ? styles["btn-icon-disabled"] : ""
        }`}
        onClick={onClick}
        style={{
          width: size,
          height: size,
          backgroundColor: variant !== "fade" ? getColor(color) : "auto",
          borderRadius: "50%",
          ...style,
        }}
        disabled={disabled}
      >
        {children ? (
          children
        ) : (
          <FontAwesomeIcon
            icon={icon as IconDefinition}
            color={getColor(iconColor)}
            style={{
              width: iconSize,
              height: iconSize,
            }}
          />
        )}
        <span className="sr-only">{title}</span>
      </button>
    );
  },
);

IconButton.displayName = "IconButton";

export default IconButton;
