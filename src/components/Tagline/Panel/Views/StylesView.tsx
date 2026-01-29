import React from 'react';
import { observer } from 'mobx-react-lite';
import { TaglineStore, TagRadius, TagSize, TagStyleVariant, TagAlignment } from '../../../../store/TaglineStore';
import { PanelHeader } from '../UI/PanelHeader';
import styles from '../Panel.module.css';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { clsx } from 'clsx';

interface Props {
  store: TaglineStore;
}

export const StylesView: React.FC<Props> = observer(({ store }) => {
  const { settings } = store;

  const setStyle = (v: TagStyleVariant) => store.updateSettings({ style: v });
  const setSize = (v: TagSize) => store.updateSettings({ size: v });
  const setRadius = (v: TagRadius) => store.updateSettings({ radius: v });
  const setAlign = (v: TagAlignment) => store.updateSettings({ alignment: v });

  return (
    <>
      <PanelHeader 
        title="Styles" 
        onBack={() => store.goBack()}
        onClose={() => store.toggleSettings(false)}
      />
      <div className={styles.content}>
        
        <div className={styles.formGroup}>
          <label className={styles.label}>Style</label>
          <div className={styles.optionsGrid}>
             {(['default', 'outline', 'soft', 'ghost'] as const).map(s => (
               <button
                 key={s}
                 className={clsx(styles.optionButton, settings.style === s && styles.active)}
                 onClick={() => setStyle(s)}
               >
                 Aa
               </button>
             ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Size</label>
          <div className={styles.optionsGrid}>
            {(['XS', 'S', 'M', 'L', 'XL'] as const).map(s => (
               <button
                 key={s}
                 className={clsx(styles.optionButton, settings.size === s && styles.active)}
                 onClick={() => setSize(s)}
                 style={{ fontSize: s === 'XS' ? 10 : s === 'XL' ? 14 : 12 }} 
               >
                 {s}
               </button>
             ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Radius</label>
           <div className={styles.optionsGrid}>
            {[0, 4, 8, 12, 100].map(r => (
               <button
                 key={r}
                 className={clsx(styles.optionButton, settings.radius === r && styles.active)}
                 onClick={() => setRadius(r as TagRadius)}
               >
                 {r}
               </button>
             ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Alignment</label>
           <div className={styles.optionsGrid}>
             <button
               className={clsx(styles.optionButton, settings.alignment === 'left' && styles.active)}
               onClick={() => setAlign('left')}
             >
               <AlignLeft size={16} />
             </button>
             <button
               className={clsx(styles.optionButton, settings.alignment === 'center' && styles.active)}
               onClick={() => setAlign('center')}
             >
               <AlignCenter size={16} />
             </button>
             <button
               className={clsx(styles.optionButton, settings.alignment === 'right' && styles.active)}
               onClick={() => setAlign('right')}
             >
               <AlignRight size={16} />
             </button>
          </div>
        </div>

      </div>
    </>
  );
});
