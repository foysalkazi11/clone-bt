import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import {
  FontAwesomeIcon,
  FontAwesomeIconProps,
} from "@fortawesome/react-fontawesome";
import getColor from "utils/colors/getColor";
import React, { HTMLAttributes } from "react";

// type IconProps = (React.HTMLAttributes<HTMLImageElement> | FontAwesomeIconProps) & {
//   /** Fontawesome icon */
//   icon: TFontawesomeIcon;
//   /** Size for the Icon. i.e "1.2500rem"|"20px"|20 */
//   size?: Size;
//   /** Color for the icon; Must be in hexa code. i.e #eee | #333 */
//   color?: "primary" | "secondary" | "white" | `#${string}` | string;
//   /** Custom styling for icon */
//   style?: React.CSSProperties;
//   /** Custom classname for icon */
//   className?: string;
//   /** If the Icon is image element then we need to pass it as children */
//   children?: React.ReactNode;
// };

//@ts-ignore
export interface IconProps
  extends Partial<HTMLAttributes<HTMLImageElement>>,
    FontAwesomeIconProps {
  /** For accessibility and testing */
  title?: string;
  /** Fontawesome icon */
  icon?: any;
  /** If the icon is hosted on some external url */
  url?: string;
  /** Size for the Icon. i.e "1.2500rem"|"20px"|20 */
  size?: Size;
  /** Color for the icon; Must be in hexa code. i.e #eee | #333 */
  color?: "primary" | "secondary" | "white" | "gray" | `#${string}` | string;
  /** Custom styling for icon */
  style?: React.CSSProperties;
  /** Custom classname for icon */
  className?: string;
  /** If the Icon is an image element, then we need to pass it as children */
  children?: React.ReactNode;
  // handle onClick function
  onClick?: (e: React.MouseEvent) => void;
}

function Icon(props: IconProps): React.JSX.Element {
  const {
    title,
    size,
    style,
    className,
    icon,
    color,
    url,
    children,
    ...others
  } = props;

  const isEmoji = (str: string) => {
    const urlRegex = /^(https?:\/\/|www\.)[^\s]+$/;
    if (urlRegex.test(str)) {
      return false;
    }

    const base64Regex = /^(data:\w+\/[a-zA-Z+\-.]+;base64,)?([A-Za-z0-9+/=]+)$/;
    if (base64Regex.test(str)) {
      return false;
    }

    const emojiRegex = /(?:[\p{Emoji}\u200d]+)(?![\w.])/gu;
    return emojiRegex.test(str);
  };

  // If there is any custom icon url or icon stored in filestorage then we will be using this icon as a fallback icon
  if (icon && !url && !children) {
    return (
      <FontAwesomeIcon
        {...(others as unknown as FontAwesomeIconProps)}
        title={title}
        aria-labelledby={title}
        data-testid={title}
        icon={icon}
        className={className}
        style={{
          width: size,
          height: size,
          ...style,
        }}
        color={getColor(color)}
        fill="#333"
      />
    );
  }

  if (url && isEmoji(url)) {
    return (
      <span className="mr-2">
        {/* If the favicon is not an image, display it as text (emoji) */}
        {url}
      </span>
    );
  }

  return (
    <img
      // src={url || `/icons/${children}.svg`}
      src={url || (children as string)}
      alt="icon"
      style={{
        width: size,
        height: size,
        color: getColor(color),
        ...style,
      }}
      className={className}
      {...(others as React.HTMLAttributes<HTMLImageElement>)}
    />
  );
}

export default Icon;
