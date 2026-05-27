'use client';

import React from 'react';
import { useHubLayout } from 'hooks/api/useHubLayout';
import HubBlock from './partials/HubBlock';
import styles from './HubRightPanel.module.scss';

const HubRightPanel = (): React.ReactElement => {
  const { rightLayout } = useHubLayout();

  return (
    <div className={styles.panel}>
      {rightLayout.rows.map((row) =>
        row.blocks.map((block) => (
          <HubBlock key={block.id} block={block} />
        )),
      )}
    </div>
  );
};

export default HubRightPanel;
