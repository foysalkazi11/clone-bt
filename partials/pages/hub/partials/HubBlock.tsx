'use client';

import React, { useCallback } from 'react';
import type { HubFeatureType, HubLayoutBlock } from 'types/hub.types';
import SpaceThread from '@atomic/organism/Threads/Space/SpaceThread.component';
import FeaturedActionCard from './FeaturedActionCard';
import { useHubFeaturedCards, useFeaturedCardMutations } from 'hooks/api/useFeaturedCards';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import { useUser } from 'context/Auth.context';
import styles from './HubBlock.module.scss';

interface HubBlockProps {
  block: HubLayoutBlock;
  setShowBanner?: React.Dispatch<React.SetStateAction<boolean>>;
}

const BLOCK_LABELS: Record<HubFeatureType, string> = {
  'activity-feed': 'Activity Feed',
  'featured-cards': 'Featured',
  participants: 'Participants',
  channels: 'Channels',
  meetups: 'Meetups',
  shelves: 'Shelves',
  'recent-messages': 'Recent Messages',
  'popular-discussions': 'Popular Discussions',
  blogs: 'Blogs',
  photos: 'Photos',
  'shop-products': 'Shop',
  campaigns: 'Campaigns',
  'recent-rooms': 'Recent Rooms',
  'recent-spaces': 'Recent Spaces',
  events: 'Events',
  'members-spotlight': 'Members Spotlight',
  tasks: 'Tasks',
  notes: 'Notes',
};

// Isolated subcomponent so hooks only run when this block type is mounted
const HubFeaturedCardsBlock = ({ base }: { base: string }): React.ReactElement => {
  const { id: spaceId } = useSpace();
  const { id: tenantId } = useTenant();
  const user = useUser();
  const userId = user?.id ?? '';

  const { cards, refetch } = useHubFeaturedCards(spaceId, tenantId, userId);
  const { dismissCard } = useFeaturedCardMutations();

  const handleDismiss = useCallback(
    async (cardId: string) => {
      await dismissCard(cardId, userId);
      refetch();
    },
    [dismissCard, userId, refetch],
  );

  return (
    <div className={`${base} ${styles['block--featured']}`}>
      {cards.map((card) => (
        <FeaturedActionCard key={card._id} card={card} onDismiss={handleDismiss} />
      ))}
    </div>
  );
};

const noop: React.Dispatch<React.SetStateAction<boolean>> = () => {};

const HubBlock = ({ block, setShowBanner }: HubBlockProps): React.ReactElement => {
  const isPanel = block.style !== 'section';
  const base = `${styles.block} ${isPanel ? styles['block--panel'] : styles['block--section']}`;

  if (block.type === 'activity-feed') {
    return (
      <div className={`${base} ${styles['block--feed']}`}>
        <SpaceThread setShowBanner={setShowBanner ?? noop} />
      </div>
    );
  }

  if (block.type === 'featured-cards') {
    return <HubFeaturedCardsBlock base={base} />;
  }

  return (
    <div className={base}>
      <div className={styles.block__placeholder}>
        <span className={styles.block__label}>{BLOCK_LABELS[block.type]}</span>
      </div>
    </div>
  );
};

export default HubBlock;
