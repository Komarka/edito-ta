import React, { useState, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore } from '../../../../store/TaglineStore';
import { PanelHeader } from '../UI/PanelHeader';
import styles from '../Panel.module.css';

interface Props {
  store: TaglineStore;
  mode: 'create' | 'edit';
}

export const ItemEditorView: React.FC<Props> = observer(({ store, mode }) => {
  const [label, setLabel] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    if (mode === 'edit' && store.currentEditingTag) {
      setLabel(store.currentEditingTag.label);
      setLink(store.currentEditingTag.link);
    } else {
      setLabel('New Feature');
      setLink('');
    }
  }, [mode, store.currentEditingTag]);

  const handleSave = () => {
    if (mode === 'create') {
      store.addTag({ label, link });
    } else if (mode === 'edit' && store.editingTagId) {
      store.updateTag(store.editingTagId, { label, link });
    }
  };

  const handleDelete = () => {
    if (mode === 'edit' && store.editingTagId) {
      store.deleteTag(store.editingTagId);
      store.goBack();
    }
  };

  return (
    <>
      <PanelHeader 
        title={mode === 'create' ? 'Add item' : 'Edit item'}
        onBack={() => store.goBack()}
        onClose={() => store.toggleSettings(false)}
      />
      <div className={styles.content}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Label</label>
          <input 
            className={styles.input}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Free Shipping"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Link</label>
          <input 
            className={styles.input}
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className={styles.buttonStack}>
          <button className={styles.buttonPrimary} onClick={handleSave}>
            Done
          </button>
          
          {mode === 'edit' && (
            <button 
              className={styles.buttonSecondary} 
              style={{color: '#ef4444', borderColor: '#fca5a5'}}
              onClick={handleDelete}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </>
  );
});
