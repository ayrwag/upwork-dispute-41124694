import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import CustomButton from '../CustomButton';
import CreateAccountButton from '../CreateAccountButton';
import styles from './VisitorDailyOutlook.module.css';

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

    return (
        <div className={styles.layout}>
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
            <p className={styles.interpretation}>{interpretation}</p>
            <div className="text-center mb-4">
                <p className="text-emphasis font-medium">
                    Sign up for an account to get detailed insights, additional features, and personalized daily readings!
                </p>
            </div>
            <div className="flex justify-center mb-4">
                <CreateAccountButton />
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </div>
    );
}

export default VisitorDailyOutlook;
