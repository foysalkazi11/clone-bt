import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import React from "react";

import styles from "./Carousel.module.scss";

type CarouselContainerProps = {
  children: React.ReactNode;
  showDots?: boolean;
  dotsStyle?: React.CSSProperties;
  carouselStyle?: React.CSSProperties;
  carouselContainerStyle?: React.CSSProperties;
  carouselClass?: string;
  carouselContainerClass?: string;
  showArrows?: boolean;
  scrollToItemNumber?: number;
};
export function CarouselContainer({
  children,
  dotsStyle = {},
  carouselStyle = {},
  carouselContainerStyle = {},
  showDots = false,
  showArrows = true,
  scrollToItemNumber = 0,
  carouselClass = "",
  carouselContainerClass = "",
}: CarouselContainerProps) {
  const scrollContainer = useRef<HTMLUListElement>(null);
  const [showLeftNav, setShowLeftNav] = useState(false);
  const [showRightNav, setShowRightNav] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [visibleItems, setVisibleItems] = useState({ start: 0, end: 0 });

  const scrollToItem = (index: number) => {
    setActiveSlide(index);
    const container = scrollContainer?.current;
    if (container) {
      const itemElements = container.querySelectorAll("li");
      const itemWidth =
        itemElements.length > 0
          ? itemElements[0].getBoundingClientRect().width
          : 0;
      const scrollTo = index * itemWidth;
      container.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  function scrollLeft() {
    scrollContainer?.current?.scrollBy({
      left: -window.innerWidth,
      behavior: "smooth",
    });
    setActiveSlide((prev) => Math.max(prev - 1, 0));
  }

  function scrollRight() {
    scrollContainer?.current?.scrollBy({
      left: window.innerWidth,
      behavior: "smooth",
    });
    setActiveSlide((prev) =>
      Math.min(prev + 1, React.Children.count(children) - 1),
    );
  }

  useEffect(() => {
    const handleResize = () => {
      const container = scrollContainer.current;
      if (container) {
        const itemElements = container.querySelectorAll("li");
        const itemWidth =
          itemElements.length > 0 ? itemElements[0].clientWidth : 0;
        const start = Math.floor(container.scrollLeft / itemWidth);
        const end = start + Math.floor(container.clientWidth / itemWidth);
        setVisibleItems({ start, end });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const container = scrollContainer.current;
      if (container) {
        const itemElements = container.querySelectorAll("li");
        const itemWidth = itemElements[0]?.clientWidth || 0;
        const newActiveSlide = Math.round(container.scrollLeft / itemWidth);
        setActiveSlide(newActiveSlide);
        setShowLeftNav(container.scrollLeft > 0);
        setShowRightNav(
          container.scrollLeft < container.scrollWidth - container.clientWidth,
        );
      }
    };

    const container = scrollContainer.current;
    if (container) {
      setShowLeftNav(container.scrollLeft > 0);
      setShowRightNav(
        container.scrollLeft < container.scrollWidth - container.clientWidth,
      );
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollToItemNumber) scrollToItem(scrollToItemNumber);
  }, [scrollToItemNumber]);

  return (
    <div
      className={`${styles.carouselContainer} ${carouselContainerClass}`}
      style={carouselContainerStyle}
    >
      <ul
        className={`${styles.carousel} ${carouselClass}`}
        style={carouselStyle}
        ref={scrollContainer}
      >
        {children}
      </ul>
      <div className={styles.navBtnContainer}>
        {showArrows && showLeftNav && (
          <button
            className={`${styles.nav_btn} ${styles["nav_btn--left"]}`}
            onClick={scrollLeft}
          >
            <FontAwesomeIcon icon={faChevronLeft} />
            <span className="sr_only">Scroll left</span>
          </button>
        )}
        {showArrows && showRightNav && (
          <button
            className={`${styles.nav_btn} ${styles["nav_btn--right"]}`}
            onClick={scrollRight}
          >
            <FontAwesomeIcon icon={faChevronRight} />
            <span className="sr_only">Scroll right</span>
          </button>
        )}
      </div>

      {showDots && (
        <div className={styles.dotsContainer} style={dotsStyle}>
          {React.Children.map(children, (_, index) => {
            return (
              <button
                key={index}
                className={`${styles.dot} ${index === activeSlide ? styles.activeDot : ""}`}
                onClick={() => scrollToItem(index)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

type CarouselItem = React.ComponentPropsWithoutRef<"li"> & {
  children: React.ReactNode;
};

export function CarouselItemWithFixedWidth({
  children,
  ...props
}: CarouselItem) {
  return (
    <li className={styles.item} {...props}>
      {children}
    </li>
  );
}
export function CarouselItem({ children, ...props }: CarouselItem) {
  return (
    <li className={styles.itemWithoutWidth} {...props}>
      {children}
    </li>
  );
}
