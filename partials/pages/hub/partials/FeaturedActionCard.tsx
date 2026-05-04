"use client";

import React from "react";
import Link from "next/link";
import type { FeaturedCard } from "types/featuredCard.types";
import styles from "./FeaturedActionCard.module.scss";

interface FeaturedActionCardProps {
  card: FeaturedCard;
  onDismiss: (cardId: string) => void;
}

const CTA_LABEL: Record<FeaturedCard["cardType"], string> = {
  JOIN: "Join Now",
  RSVP: "RSVP",
  SHOP: "Shop Now",
  ANNOUNCEMENT: "Read More",
};

const FeaturedActionCard = ({ card, onDismiss }: FeaturedActionCardProps): React.ReactElement => {
  const ctaLabel = card.ctaLabel || CTA_LABEL[card.cardType];

  return (
    <article className={`${styles.card} ${styles[`card--${card.cardType.toLowerCase()}`]}`}>
      <div className={styles.card__body}>
        <h4 className={styles.card__title}>{card.title}</h4>
        {card.subtitle && <p className={styles.card__subtitle}>{card.subtitle}</p>}
      </div>

      <div className={styles.card__actions}>
        {card.targetUrl ? (
          <Link href={card.targetUrl} className={styles.card__cta}>
            {ctaLabel}
          </Link>
        ) : (
          <span className={styles.card__cta}>{ctaLabel}</span>
        )}
        {card.dismissible && (
          <button
            aria-label="Dismiss card"
            className={styles.card__dismiss}
            onClick={() => onDismiss(card._id)}
          >
            &times;
          </button>
        )}
      </div>
    </article>
  );
};

export default FeaturedActionCard;
