import React from 'react';

interface SuccessMessageProps {
    transactionId: string;
    amount: string;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ transactionId, amount }) => {
    return (
        <div className="w-1/3 mx-auto p-4 bg-white rounded-lg shadow-md mt-4 text-center">
            <h2 className="text-2xl font-bold mb-4">Payment Successful</h2>
            <p className="text-gray-700 mb-2">Transaction ID: {transactionId}</p>
            <p className="text-gray-700 mb-4">Amount: ${amount}</p>
            <p className="text-green-500 font-semibold">Thank you for your purchase!</p>
        </div>
    );
};

export default SuccessMessage;
