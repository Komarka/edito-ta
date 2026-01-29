import React from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore } from '../../../store/TaglineStore';
import { MainView } from './Views/MainView';
import { ItemEditorView } from './Views/ItemEditorView';
import { StylesView } from './Views/StylesView';
import styles from './Panel.module.css';

interface Props {
  store: TaglineStore;
}

export const SettingsContainer: React.FC<Props> = observer(({ store }) => {
  const renderView = () => {
    switch (store.activeView) {
      case 'main':
        return <MainView store={store} />;
      case 'create':
        return <ItemEditorView store={store} mode="create" />;
      case 'edit':
        return <ItemEditorView store={store} mode="edit" />;
      case 'styles':
        return <StylesView store={store} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.panel}>
      {renderView()}
    </div>
  );
});
