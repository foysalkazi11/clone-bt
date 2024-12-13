import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import styles from "./StarRating.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/pro-light-svg-icons";

type StarRatingProps = {
  rating?: number;
  setRating?: (rating: number) => void;
  isAbleToSetRating?: boolean;
};

const StarRating = ({
  rating = 0,
  setRating = () => {},
  isAbleToSetRating = true,
}: StarRatingProps) => {
  const [hover, setHover] = useState(0);

  useEffect(() => {
    if (isAbleToSetRating) {
      setHover(rating);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rating]);
  return (
    <div className={styles.starRatingContainer}>
      {[...Array(5)].map((_, index) => {
        index += 1;
        return (
          <button
            type="button"
            key={index}
            className={`${styles.button} ${
              index <= (hover || rating) ? styles.on : styles.off
            }`}
            style={{ cursor: isAbleToSetRating ? "pointer" : "default" }}
            onClick={() => isAbleToSetRating && setRating(index)}
            onMouseEnter={() => isAbleToSetRating && setHover(index)}
            onMouseLeave={() => isAbleToSetRating && setHover(rating)}
          >
            <FontAwesomeIcon
              icon={faStar}
              className={styles.star}
            ></FontAwesomeIcon>
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
