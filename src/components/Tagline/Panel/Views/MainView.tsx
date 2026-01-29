import React from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore } from '../../../../store/TaglineStore';
import { PanelHeader } from '../UI/PanelHeader';
import styles from '../Panel.module.css';
import { GripVertical, Plus, Palette, ChevronRight } from 'lucide-react';

interface Props {
  store: TaglineStore;
}

export const MainView: React.FC<Props> = observer(({ store }) => {
  const [dragStartIndex, setDragStartIndex] = React.useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragStartIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (index: number) => {
    if (dragStartIndex !== null && dragStartIndex !== index) {
      store.moveTag(dragStartIndex, index);
    }
    setDragStartIndex(null);
  };

  return (
    <>
      <PanelHeader 
        title="Tagline" 
        onClose={() => store.toggleSettings(false)} 
      />
      <div className={styles.content}>
        <div className={styles.list}>
          {store.tags.map((tag, index) => (
            <div 
              key={tag.id} 
              className={styles.listItem}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(index)}
              onClick={() => store.startEditingTag(tag.id)}
              style={{ opacity: dragStartIndex === index ? 0.5 : 1 }}
            >
              <GripVertical size={16} className={styles.dragHandle} />
              <span className={styles.listContent}>{tag.label}</span>
            </div>
          ))}
          
          <button 
            className={styles.addItemButton}
            onClick={() => store.setView('create')}
          >
            <Plus size={18} />
            Add item
          </button>
        </div>
      </div>

      <div className={styles.footer}>
        <button 
          className={styles.stylesButton}
          onClick={() => store.setView('styles')}
        >
          <div className={styles.buttonContent}>
            <Palette size={18} />
            <span>Styles</span>
          </div>
          <ChevronRight size={18} />
        </button>
      </div>
    </>
  );
});
