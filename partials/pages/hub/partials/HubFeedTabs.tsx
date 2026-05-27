'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  faAt,
  faLayerGroup,
  faMessages,
  faThumbTack,
} from '@fortawesome/pro-regular-svg-icons';
import {
  faAt as faAtSolid,
  faLayerGroup as faLayerGroupSolid,
  faMessages as faMessagesSolid,
  faThumbTack as faThumbTackSolid,
} from '@fortawesome/pro-solid-svg-icons';
import Icon from '@atomic/atoms/Icon/Icon.component';
import useNavigation from 'hooks/useNavigation';
import routes from 'routes';
import { SearchParams } from 'partials/organism/Threads/types/enums';
import styles from './HubFeedTabs.module.scss';

const TABS = [
  { title: 'All',      icon: faMessages,    active: faMessagesSolid,    type: ''           },
  { title: 'Saved',    icon: faThumbTack,   active: faThumbTackSolid,   type: 'SAVED_ITEMS' },
  { title: 'Mentions', icon: faAt,          active: faAtSolid,          type: 'MENTIONS'   },
  { title: 'Contents', icon: faLayerGroup,  active: faLayerGroupSolid,  type: 'CONTENTS'   },
] as const;

const HubFeedTabs = (): React.ReactElement => {
  const navigate = useNavigation();
  const searchParams = useSearchParams();
  const activeType = searchParams.get(SearchParams.MESSAGE_TYPE) ?? '';

  return (
    <div className={styles.tabs}>
      <menu className={styles.tabs__menu}>
        {TABS.map((tab) => {
          const isActive = activeType === tab.type;
          const href =
            tab.type === ''
              ? navigate.toSpace({ keepContext: true, page: routes.library.hub })
              : `?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(tab.type)}`;

          return (
            <Link
              key={tab.title}
              href={href}
              className={`${styles.tab} ${isActive ? styles['tab--active'] : ''}`}
            >
              <Icon icon={isActive ? tab.active : tab.icon} size={16} className="mr-1" />
              <span className={styles.tab__label}>{tab.title}</span>
            </Link>
          );
        })}
      </menu>
    </div>
  );
};

export default HubFeedTabs;
