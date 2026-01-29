import React from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore } from '../../store/TaglineStore';
import { Preview } from './Preview/Preview';
import { SettingsContainer } from './Panel/SettingsContainer.tsx';
import styles from './Tagline.module.css';

interface Props {
  store: TaglineStore;
}

export const TaglineElement: React.FC<Props> = observer(({ store }) => {
  return (
    <div className={styles.container}>
      <Preview store={store} />
      {store.isSettingsOpen && <SettingsContainer store={store} />}
    </div>
  );
});
