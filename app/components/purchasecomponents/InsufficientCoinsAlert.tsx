import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/24/solid';

interface InsufficientCoinsAlertProps {
  isOpen: boolean;
  closeAlert: () => void;
  onPurchaseCoins: () => void;
}

const InsufficientCoinsAlert: React.FC<InsufficientCoinsAlertProps> = ({ isOpen, closeAlert, onPurchaseCoins }) => {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="fixed inset-0 z-10 overflow-y-auto" onClose={closeAlert}>
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" />
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 sm:mx-0 sm:h-10 sm:w-10">
                  <ExclamationCircleIcon className="h-8 w-8 text-red-600" aria-hidden="true" />
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Insufficient Coins</h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      You do not have enough Cloud Coins to perform this action.
                      Please purchase additional coins to continue.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button type="button" className="btn btn-primary"
                      onClick={onPurchaseCoins}>
                Purchase Coins
              </button>
              <button type="button" className="btn btn-secondary mr-2"
                      onClick={closeAlert}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default InsufficientCoinsAlert;
