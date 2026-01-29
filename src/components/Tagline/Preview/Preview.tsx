import React from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore } from '../../../store/TaglineStore';
import { Tag } from './Tag.tsx';
import styles from './Preview.module.css';
import { clsx } from 'clsx';

interface Props {
  store: TaglineStore;
}

export const Preview: React.FC<Props> = observer(({ store }) => {
  const { tags, settings } = store;

  return (
    <div className={styles.previewContainer}>
      <h2 className={styles.heading}>Tagline element</h2>
      <div 
        className={clsx(styles.tagsWrapper, styles[`align-${settings.alignment}`])}
      >
        {tags.map(tag => (
          <Tag 
            key={tag.id} 
            item={tag} 
            settings={settings} 
          />
        ))}
      </div>
    </div>
  );
});
