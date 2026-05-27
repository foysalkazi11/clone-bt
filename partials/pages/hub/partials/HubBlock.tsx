'use client';

import React, { useCallback } from 'react';
import { useQuery } from '@apollo/client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { HubFeatureType, HubLayoutBlock } from 'types/hub.types';
import SpaceThread from '@atomic/organism/Threads/Space/SpaceThread.component';
import FeaturedActionCard from './FeaturedActionCard';
import { useHubFeaturedCards, useFeaturedCardMutations } from 'hooks/api/useFeaturedCards';
import { useSpaceChannels } from 'hooks/api/useChannels';
import { GET_SPACE_MEMBERS } from '@graphql/participant.graphql';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import { useUser } from 'context/Auth.context';
import { SearchParams } from 'partials/organism/Threads/types/enums';
import styles from './HubBlock.module.scss';

interface HubBlockProps {
  block: HubLayoutBlock;
  setShowBanner?: React.Dispatch<React.SetStateAction<boolean>>;
}

const BLOCK_LABELS: Record<HubFeatureType, string> = {
  'activity-feed': 'Activity Feed',
  'featured-cards': 'Featured',
  participants: 'Members',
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
  'members-spotlight': 'Spotlight',
  tasks: 'Tasks',
  notes: 'Notes',
};

// ── Activity feed ─────────────────────────────────────────────────────────────

const noop: React.Dispatch<React.SetStateAction<boolean>> = () => {};

// ── Featured cards ────────────────────────────────────────────────────────────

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

// ── Channels panel block ──────────────────────────────────────────────────────

const HubChannelsBlock = ({ base }: { base: string }): React.ReactElement => {
  const { id: spaceId } = useSpace();
  const { id: tenantId } = useTenant();
  const { channels, loading } = useSpaceChannels(spaceId, tenantId);
  const searchParams = useSearchParams();
  const activeChannelId = searchParams.get(SearchParams.CHANNEL_ID) ?? '';

  return (
    <div className={`${base} ${styles['block--channels']}`}>
      <div className={styles.block__panelHeader}>
        <span className={styles.block__panelTitle}>Channels</span>
      </div>
      {loading ? (
        <div className={styles.block__panelLoading}>Loading…</div>
      ) : (
        <ul className={styles.channelList}>
          {channels.map((ch) => {
            const isActive = activeChannelId === ch._id;
            return (
              <li key={ch._id}>
                <Link
                  href={isActive ? '?' : `?${SearchParams.CHANNEL_ID}=${ch._id}`}
                  className={`${styles.channelList__item} ${isActive ? styles['channelList__item--active'] : ''}`}
                >
                  <span className={styles.channelList__hash}>#</span>
                  <span className={styles.channelList__name}>{ch.name}</span>
                </Link>
              </li>
            );
          })}
          {channels.length === 0 && (
            <li className={styles.channelList__empty}>No channels yet</li>
          )}
        </ul>
      )}
    </div>
  );
};

// ── Participants panel block ───────────────────────────────────────────────────

type MemberRow = {
  member: {
    _id: string;
    image?: string | null;
    displayName?: string | null;
    firstName?: string | null;
    lastName?: string | null;
  } | null;
};

const HubParticipantsBlock = ({ base }: { base: string }): React.ReactElement => {
  const { id: spaceId } = useSpace();
  const { data, loading } = useQuery(GET_SPACE_MEMBERS, {
    variables: { spaceId, page: 1 },
  });

  const members = (
    (data as Record<string, unknown>)?.getAllMembersOfASpace as
      | { users?: MemberRow[] }
      | undefined
  )?.users ?? [];

  return (
    <div className={`${base} ${styles['block--participants']}`}>
      <div className={styles.block__panelHeader}>
        <span className={styles.block__panelTitle}>Members</span>
      </div>
      {loading ? (
        <div className={styles.block__panelLoading}>Loading…</div>
      ) : (
        <ul className={styles.memberList}>
          {members.map(({ member }) =>
            member ? (
              <li key={member._id} className={styles.memberList__item}>
                {member.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={member.image}
                    alt=""
                    className={styles.memberList__avatar}
                  />
                ) : (
                  <span className={styles.memberList__avatarFallback}>
                    {(member.displayName ?? member.firstName ?? '?')[0].toUpperCase()}
                  </span>
                )}
                <span className={styles.memberList__name}>
                  {(member.displayName ??
                    `${member.firstName ?? ''} ${member.lastName ?? ''}`.trim()) ||
                    'Member'}
                </span>
              </li>
            ) : null,
          )}
          {members.length === 0 && (
            <li className={styles.memberList__empty}>No members yet</li>
          )}
        </ul>
      )}
    </div>
  );
};

// ── Main block ────────────────────────────────────────────────────────────────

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

  if (block.type === 'channels' && isPanel) {
    return <HubChannelsBlock base={base} />;
  }

  if (block.type === 'participants' && isPanel) {
    return <HubParticipantsBlock base={base} />;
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
