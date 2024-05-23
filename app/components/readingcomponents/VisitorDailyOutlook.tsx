import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export type VisitorReading = {
    cardId: number;
    imageUrl: string;
    title: string;
    width: number;
    height: number;
    interpretation: string;
};

const VisitorDailyOutlook: React.FC<VisitorReading> = ({ cardId, imageUrl, title, width, height, interpretation }) => {
    const router = useRouter();
    const scaledWidth = width * 0.6;
    const scaledHeight = height * 0.6;

    const handleCreateAccount = () => {
        router.push('/signup');
    };

    const handleClose = () => {
        router.push('/');
    };

    return (
        <div className="bg-white bg-opacity-80 shadow-md rounded-lg p-6 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-center mb-4">Your Card for Today</h2>
            <div className="flex justify-center mb-4">
                <Image 
                    key={'VRI' + cardId}
                    src={imageUrl} 
                    alt={title} 
                    width={scaledWidth} 
                    height={scaledHeight} 
                    className="rounded-lg"
                />
            </div>
            <h3 className="text-xl font-semibold text-center mb-2">{title}</h3>
            <p className="text-gray-700 text-center mb-4">{interpretation}</p>
            <div className="text-center mb-4">
                <p className="text-gray-800 font-medium">
                    Sign up for an account to get detailed insights, additional features, and personalized daily readings!
                </p>
            </div>
            <div className="flex justify-center mb-4">
                <button
                    onClick={handleCreateAccount}
                    className="btn btn-primary"
                >
                    Create an Account
                </button>
            </div>
            <div className="flex justify-center">
                <button
                    onClick={handleClose}
                    className="btn btn-secondary"
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export default VisitorDailyOutlook;
