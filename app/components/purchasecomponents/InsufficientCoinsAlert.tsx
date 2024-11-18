// app/components/purchasecomponents/InsufficientCoinsAlert.tsx
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/24/solid';
import CustomButton from '../CustomButton';
import styles from './InsufficientCoinsAlert.module.css';

interface InsufficientCoinsAlertProps {
  isOpen: boolean;
  closeAlert: () => void;
  onPurchaseCoins: () => void;
}

const InsufficientCoinsAlert: React.FC<InsufficientCoinsAlertProps> = ({
  isOpen,
  closeAlert,
  onPurchaseCoins
}) => {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className={styles.modalOverlay} onClose={closeAlert}>
        <Dialog.Panel className={styles.modalContainer}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <div className={styles.iconContainer}>
                <ExclamationCircleIcon className={styles.icon} aria-hidden="true" />
              </div>
              <div className={styles.modalBody}>
                <h3 className={styles.modalTitle}>Insufficient Coins</h3>
                <div>
                  <p className={styles.modalMessage}>
                    You do not have enough Cloud Coins to perform this action.
                    Please purchase additional coins to continue.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.modalFooter}>
            <CustomButton type="action" onClick={closeAlert}>
              Cancel
            </CustomButton>
            <CustomButton type="action" onClick={onPurchaseCoins}>
              Purchase Coins
            </CustomButton>
          </div>
        </Dialog.Panel>
      </Dialog>
    </Transition>
  );
};

export default InsufficientCoinsAlert;
