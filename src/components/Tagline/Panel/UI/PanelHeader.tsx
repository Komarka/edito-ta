import React from 'react';
import styles from '../Panel.module.css';
import { X, ChevronLeft } from 'lucide-react';

interface Props {
  title: string;
  onClose?: () => void;
  onBack?: () => void;
}

export const PanelHeader: React.FC<Props> = ({ title, onClose, onBack }) => {
  return (
    <div className={styles.header}>
      {onBack ? (
        <button onClick={onBack} className={styles.backButton}>
          <ChevronLeft size={20} />
        </button>
      ) : <div />}
      
      <h3 className={styles.title}>{title}</h3>
      
      {onClose ? (
        <button onClick={onClose} className={styles.closeButton}>
          <X size={20} />
        </button>
      ) : <div style={{width: 28}} />}
    </div>
  );
};
