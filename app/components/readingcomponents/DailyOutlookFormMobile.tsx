// app/components/DailyOutlookFormMobile.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Reading, Layout } from '../../types';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import styles from './DailyOutlookFormMobile.module.css';
import CustomButton from '../CustomButton';
import DailyOutlookHeader from './DailyOutlookHeader';
import DailyOutlookDescription from './DailyOutlookDescription';
import DailyOutlookActionButton from './DailyOutlookActionButton';
import HistoryButton from './HistoryButton';
import DailyOutlookImage from './DailyOutlookImage';

interface FormComponentProps {
  onFormSubmit: (data: Reading) => void;
  layout: Layout | null;
  reading: Reading | null;
}

const FormComponent: React.FC<FormComponentProps> = ({ onFormSubmit, layout, reading }) => {
  const [formState, setFormState] = useState({ coins: 0 });
  const router = useRouter();
  const { user, coins } = useUserStore(state => ({ user: state.user, coins: state.coins }));
  const token = useAuthConfig();

  const getReadingState = (): 'not_started' | 'in_progress' | 'complete' => {
    if (!reading) return 'not_started';
    const fourthStage = reading.readingstages?.find(stage => stage.position === 4);
    if (fourthStage?.interpretation?.status === 'Complete') return 'complete';
    return 'in_progress';
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!reading) {
      const isDOSubmitting = localStorage.getItem('isDOSubmitting');
      if (isDOSubmitting) return;
      localStorage.setItem('isDOSubmitting', 'true');
      try {
        const headers = createAuthHeaders(token);
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
          {
            userId: user?.userId,
            deckId: 2,
            coins: formState.coins,
            layoutId: 4
          },
          headers
        );
        const newReading: Reading = {
          ...response.data.reading,
        };
        onFormSubmit(newReading);
      } catch (error) {
        console.error('Error creating reading:', error);
        router.push('/error');
      } finally {
        localStorage.removeItem('isDOSubmitting');
      }
    } else {
      onFormSubmit(reading);
    }
  };

  const isMember = user?.roleName === 'Member';

  useEffect(() => {
    return () => {
      localStorage.removeItem('isDOSubmitting');
    };
  }, []);

  const readingState = getReadingState();

  return (
    <div className={styles.container}>
      <div className={styles.imageConatiner}>
        <DailyOutlookImage />
      </div>
      <DailyOutlookHeader />
      <DailyOutlookDescription isMember={isMember} coins={coins}>
        <div className={styles.buttonContainer}>
          <DailyOutlookActionButton readingState={readingState} handleSubmit={handleSubmit} showCostBadge={readingState === 'not_started'} cost={0} userCoins={1} />
          <HistoryButton />
        </div>
      </DailyOutlookDescription>
      <CustomButton type='close' onClick={() => router.push('/')}>
        Close
      </CustomButton>
    </div>
  );
};

export default FormComponent;
