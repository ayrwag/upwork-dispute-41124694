// components/mobile/InterpretationPanel.tsx
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './InterpretationPanel.module.css';

interface InterpretationPanelProps {
  isOpen: boolean;
  isAvailable: boolean;
  interpretationText: (string|undefined)[];
  onOpen: () => void;
  onClose: () => void;
  onRequestInterpretation: () => void;
}

const InterpretationPanel: React.FC<InterpretationPanelProps> = ({ isOpen, isAvailable, interpretationText, onOpen, onClose, onRequestInterpretation }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.interpretationPanel}
          initial={{ x: '100%' }}
          animate={{ x: '0%' }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.panelHeader}>
            <button onClick={onClose} className={styles.closeButton}>Close</button>
          </div>
          <div className={styles.panelContent}>
            {isAvailable ? (
              <p>{interpretationText}</p>
            ) : (
              <p>The interpretation is not yet available.</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InterpretationPanel;
