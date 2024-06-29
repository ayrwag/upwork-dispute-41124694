import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/solid';
import { format } from 'date-fns';
import CustomButton from './CustomButton';
import { Membership } from '../store/userStore';

const MembershipModal = ({ membership, closeModal }: { membership: Membership, closeModal: () => void }) => {
  return (
    <Transition show={true} as={Fragment}>
      <Dialog as="div" className="fixed z-10 inset-0 overflow-y-auto" onClose={closeModal}>
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" />
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                  <InformationCircleIcon className="h-6 w-6 text-blue-600" aria-hidden="true" />
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Membership Details</h3>
                  <div className="mt-2">
                      <div>
                          <div className="text-sm text-gray-500">
                            <p>Membership Details:</p>
                          </div>
                      </div>
                    <p className="text-sm text-gray-500">Amount: {membership.pricepaid}</p>
                    <p className="text-sm text-gray-500">Start Date: {format(new Date(membership.startdateutc), 'MM-dd-yyyy hh:mm a')}</p>
                    <p className="text-sm text-gray-500">End Date: {format(new Date(membership.enddateutc), 'MM-dd-yyyy hh:mm a')}</p>
                    <p className="text-sm text-gray-500">Date purchased: {format(new Date(membership.createdat), 'MM-dd-yyyy hh:mm a')}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <CustomButton type='action' onClick={closeModal}>
                  Close
              </CustomButton>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default MembershipModal;
