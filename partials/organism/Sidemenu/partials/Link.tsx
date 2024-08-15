"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace } from "context/Space.context";
import React, { useEffect, useState } from "react";

import styles from "../Sidemenu.module.scss";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import { useTenant } from "context/Tenant.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Options from "@atomic/molecules/Options.component";

interface LinkProps extends TLink {
  /** If the menu is active */
  active: boolean;
  /** Slug for specific space details */
  slug?: string;
  /** Notification count */
  notification?: any;
  /** Reset notification count on clicking link */
  onResetNotification?: () => void;
  /** If the menu is in library or space settings menu mainly targeted for three column window */
  rightPanel?: boolean;

  /** If the menu is in library or space settings menu mainly targeted for three column window */
  isShelf?: boolean;
  /** Size of icon if not provided the apply default value */
  size?: number;
}
const Link = (props: LinkProps) => {
  const {
    title,
    link,
    icon,
    active,
    notification,
    isShelf,
    onResetNotification = () => { },
    size = 20,
  } = props;
  const [baseColor, setBaseColor] = useState('');

  useEffect(() => {
    const hslString = window.getComputedStyle(document.documentElement).getPropertyValue('--secondary-color');
    const adjustedColor = adjustColor(hslString, 80); // Adjust by 20%
    setBaseColor(adjustedColor);
    // adjustColor()

  });
  function adjustColor(hex: string, adjustmentAmount: number) {
    // Convert hex to HSL
    const hslString = hexToHsl(hex);
  
    // Extract HSL components
    const match = hslString.match(/hsl\((\d+), (\d+)%, (\d+)%\)/);
  
    if (match) {
      const [, h, s, l] = match;
      const lightness = parseFloat(l);
  
      // Adjust lightness directly
      const newLightness = Math.max(10, Math.min(lightness + adjustmentAmount, 25));
  
      // Convert adjusted HSL back to hex
      return hslToHex(parseFloat(h), parseFloat(s), newLightness);
    }
  
    // Return the original hex string if HSL conversion fails
    return hex;
  }
  function hexToHsl(hex: any) {
    // Remove the hash at the start if it's there
    hex = hex.replace(/^#/, '');

    // Parse the hex color
    let r = parseInt(hex.substring(0, 2), 16) / 255;
    let g = parseInt(hex.substring(2, 4), 16) / 255;
    let b = parseInt(hex.substring(4, 6), 16) / 255;

    // Find the minimum and maximum values of r, g, b
    let min = Math.min(r, g, b);
    let max = Math.max(r, g, b);
    let h: any, s, l = (min + max) / 2;

    if (min === max) {
      h = s = 0; // achromatic
    } else {
      let d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  function hslToHex(h: any, s: any, l: any) {
    s /= 100;
    l /= 100;

    let c = (1 - Math.abs(2 * l - 1)) * s;
    let x = c * (1 - Math.abs((h / 60) % 2 - 1));
    let m = l - c / 2;
    let r: any, g: any, b: any;

    if (0 <= h && h < 60) {
      r = c; g = x; b = 0;
    } else if (60 <= h && h < 120) {
      r = x; g = c; b = 0;
    } else if (120 <= h && h < 180) {
      r = 0; g = c; b = x;
    } else if (180 <= h && h < 240) {
      r = 0; g = x; b = c;
    } else if (240 <= h && h < 300) {
      r = x; g = 0; b = c;
    } else if (300 <= h && h < 360) {
      r = c; g = 0; b = x;
    }

    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }


  return (
    <div
    //  style={active ? { backgroundColor: baseColor } : {}}
    >
      <Anchor
        panel="right"
        href={link}
        className={`${styles.link} ${active ? styles["link--active"] : ""} `}
        onClick={onResetNotification}
      >

        {typeof icon === "string" ? (
          <Icon className={styles.link__icon} size={size} >
            {icon}
          </Icon>
        ) : (
          <Icon
            className={styles.link__icon}
            icon={icon}
            size={size}
          // color="#fd5109"
          />
        )}

        <h4>{title}</h4>
        {notification && +notification !== 0 ? (
          <span className={styles.link__notification}>{notification}</span>
        ) : (
          ""
        )}
      </Anchor>
    </div>
  );
};

export default Link;

const LinkSkeleton = () => {
  return (
    <div className={styles.linkSkeleton}>
      <Skeleton width={20} height={20} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  );
};

Link.Skeleton = LinkSkeleton;
