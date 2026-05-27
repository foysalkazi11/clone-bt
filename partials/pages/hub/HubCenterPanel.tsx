'use client';

import React from 'react';
import { useHubLayout } from 'hooks/api/useHubLayout';
import { getGridColumns } from 'utils/hubLayoutUtils';
import { ROW_HEIGHT_MAP } from 'utils/layoutHeightPresets';
import HubBlock from './partials/HubBlock';
import styles from './HubCenterPanel.module.scss';

interface HubCenterPanelProps {
  setShowBanner?: React.Dispatch<React.SetStateAction<boolean>>;
}

const HubCenterPanel = ({ setShowBanner }: HubCenterPanelProps): React.ReactElement => {
  const { centerLayout } = useHubLayout();

  return (
    <div className={styles.hub}>
      {centerLayout.rows.map((row) => (
        <div
          key={row.id}
          className={`${styles.hub__row} ${ROW_HEIGHT_MAP[row.height ?? 'auto']}`}
          style={{ gridTemplateColumns: getGridColumns(row.ratio) }}
        >
          {row.blocks.map((block) => (
            <HubBlock key={block.id} block={block} setShowBanner={setShowBanner} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default HubCenterPanel;
