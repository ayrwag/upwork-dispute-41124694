// app/components/natalcomponents/InterpretationDisplay.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';

interface InterpretationDisplayProps {
  interpretation?: string;
  isPolling: boolean;
  pollFailed: boolean;
}

const InterpretationDisplay: React.FC<InterpretationDisplayProps> = ({
  interpretation,
  isPolling,
  pollFailed
}) => {
  // Helper to strip any <html> tags.
  const sanitizeInterpretation = (html: string): string => {
    return html ? html.replace(/<html>/gi, '').replace(/<\/html>/gi, '') : '';
  };

  if (interpretation) {
    return (
      <div
        className={styles.explanationContent}
        dangerouslySetInnerHTML={{ 
          __html: sanitizeInterpretation(interpretation) 
        }}
      />
    );
  }

  if (isPolling) {
    return (
      <div className={styles.loadingIndicator}>
        <div className={styles.spinner}></div>
        <p>Generating your personalized interpretation...</p>
      </div>
    );
  }

  if (pollFailed) {
    return (
      <div className={styles.error}>
        The interpretation is not available now. Please return to this page again later.
      </div>
    );
  }

  return null;
};

export default InterpretationDisplay;
