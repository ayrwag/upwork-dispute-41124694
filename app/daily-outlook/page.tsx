'use client';

import React, { useState, useEffect, useRef } from 'react';
import DailyOutlookForm from '../components/readingcomponents/DailyOutlookForm';
import ReadingCanvas from '../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../types';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { useRouter } from 'next/navigation';
import { createAuthHeaders } from '../../lib/utils';
import ReadingLayout from '../components/ReadingLayout';
import { useSpring, a } from '@react-spring/web';
import { motion } from 'framer-motion';

import styles from './flip.module.css';
// import Deck from 'react-poker';
import TextCard from './TestCard';
// import Deck from '../components/reactPoker/Deck';
// import 'react-poker/dist/styles.css';

const DailyOutlook = () => {
  const token = useAuthConfig();
  const [flipped, set] = useState(false);
  const [flip, setFlip] = useState(true);
  const { transform, opacity } = useSpring({
    opacity: flipped ? 1 : 0,
    transform: `perspective(600px) rotateY(${flipped ? 180 : 0}deg)`,
    config: { mass: 5, tension: 500, friction: 80 },
  });
  const [reading, setReading] = useState<Reading | null>(null);
  const layoutRef = useRef<Layout | null>(null);
  const [domLoaded, setDomLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [interpretationId, setInterpretationId] = useState<number>(0);
  const [ding, setDing] = useState<boolean>(false);
  const router = useRouter();

  const handleDailyOutlookFormSubmit = async (newReading: Reading) => {
    setReading(newReading);
  };
  const handleRequestInterpretation = async () => {
    if (!reading || !reading.readingstages) return;
    const lastStageIndex = reading.readingstages.length - 1;
    setInterpretationId(-1);
    try {
      // const headers = createAuthHeaders(token);
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`;
      console.log('Requesting new interpretation...');
      const response = await axios.post(
        url,
        {
          readingId: reading.readingid,
          stageId: reading.readingstages[lastStageIndex].readingstageid,
        }
        // headers
      );
      console.log('Interpretation response:', response.data);
      setDing(true);
    } catch (error) {
      console.error('Error requesting interpretation:', error);
    }
  };
  const handleNavigation = async (stageId: number) => {
    if (!reading) return;
    try {
      const endpoint =
        stageId > reading.readingstages.length ? 'skip' : 'stages';
      // const headers = createAuthHeaders(token);
      console.log(`Navigating to stage ${stageId}...`);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/3`,
        {}
        // headers
      );
      setReading(response.data);
      console.log('Navigation successful:', response.data);
    } catch (error) {
      console.error('Error navigating stages:', error);
    }
  };
  useEffect(() => {
    const fetchDailyOutlookLayout = async (headers: AxiosRequestConfig) => {
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`;
      try {
        console.log('try called ', url);
        const response = await axios.get(url);
        console.log('ref current?', response.data);
        layoutRef.current = response.data;
      } catch (error) {
        console.error('Error fetching layout data:', error);
      }
    };
    setDomLoaded(true);
    const headers = createAuthHeaders(token);
    fetchDailyOutlookLayout(headers);
    setDing(true);
  }, []);

  useEffect(() => {
    // ding! Fetch that reaDing!
    // if (!ding || !token) return;
    if (!ding) return;
    const fetchReadingForToday = async (headers: AxiosRequestConfig) => {
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/3`;
      try {
        const response = await axios.get(url);
        if (response.data && !response.data.message) {
          console.log('reading data', response.data);
          setReading(response.data);
        }
      } catch (error) {
        console.error('Error fetching reading data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    const headers = createAuthHeaders(token);
    fetchReadingForToday(headers);
    setDing(false);
  }, [token, ding]);

  useEffect(() => {
    // Reading updated. Set flags.
    if (!reading || !reading.readingstages) {
      setInterpretationId(0);
      return;
    }
    const lastStageIndex = reading.readingstages.length - 1;
    const interpretationId =
      reading.readingstages[lastStageIndex].interpretation?.interpretationid;
    if (interpretationId) {
      if (
        reading.readingstages[lastStageIndex].interpretation?.status !==
        'Complete'
      ) {
        setInterpretationId(parseInt(interpretationId));
      } else {
        setInterpretationId(0);
      }
    } else {
      setInterpretationId(0);
    }
  }, [reading]);
  useEffect(() => {
    // Interpretation ID changed. Poll for completion.
    if (interpretationId <= 0) return;
    let retryCount = 0;
    const maxRetries = 60;

    const pollData = async () => {
      if (retryCount >= maxRetries) {
        console.warn('Max retries reached. Stopping polling.');
        clearInterval(intervalId);
        return;
      }
      retryCount += 1;
      console.log(`Polling attempt ${retryCount}...`);

      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations/${interpretationId}`;
        // const headers = createAuthHeaders(token);
        const response = await axios.get(url);
        console.log('Polling response:', response.data);
        if (
          response.data.interpretation &&
          response.data.status === 'Complete'
        ) {
          clearInterval(intervalId);
          setInterpretationId(0);
          console.log(
            'About to setDing to reload reading after interpretation...'
          );
          setDing(true);
          console.log('Interpretation complete. Stopping polling.');
        } else {
          console.log('Interpretation not yet complete');
        }
      } catch (error) {
        console.error('Error fetching record:', error);
      }
    };

    const intervalId = setInterval(pollData, 2300);

    return () => clearInterval(intervalId);
  }, [token, interpretationId]);

  return (
    <ReadingLayout>
      <TextCard />
      {/* {!reading && !isLoading && domLoaded && (
        <DailyOutlookForm
          onFormSubmit={handleDailyOutlookFormSubmit}
          layout={layoutRef.current}
        />
      )}
      <div>test outlook here</div>
      {reading && !isLoading && domLoaded && (
        <ReadingCanvas
          reading={reading}
          layout={layoutRef.current}
          onRequestInterpretation={handleRequestInterpretation}
          onNavigate={handleNavigation}
          onCloseReading={() => router.push('/')}
        />
      )} */}
      <div
        className="flex fill justify-center"
        onClick={() => set((state) => !state)}
      >
        <motion.div
          // className="box"
          animate={{
            // scale: [1, 2, 2, 1, 1],
            rotate: [0, 0, 90, 90, 0],
            translateX: [0, 100, 150, 250, 300],
            borderRadius: ['0%', '0%', '50%', '50%', '0%'],
          }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          <a.div
            className={`${styles.c} ${styles.back}`}
            style={{ opacity: opacity.to((o) => 1 - o), transform }}
          />
          <a.div
            className={`${styles.c} ${styles.front}`}
            style={{
              opacity,
              transform,
              rotateX: '180deg',
            }}
          />
        </motion.div>
      </div>
      {/* <motion.div
        className="box"
        animate={{
          scale: [1, 2, 2, 1, 1],
          rotate: [0, 0, 180, 180, 0],
          borderRadius: ['0%', '0%', '50%', '50%', '0%'],
        }}
        transition={{
          duration: 2,
          ease: 'easeInOut',
          times: [0, 0.2, 0.5, 0.8, 1],
          repeat: 1,
          repeatDelay: 1,
        }}
      /> */}

      <motion.div
        style={{ width: '20rem', height: '10rem' }}
        transition={{ duration: 0.7 }}
        animate={{ rotateY: flip ? 0 : 180 }}
      >
        <motion.div
          transition={{ duration: 0.7 }}
          animate={{ rotateY: flip ? 0 : 180 }}
          className="Card-new"
        >
          <motion.div
            transition={{ duration: 0.7 }}
            animate={{ rotateY: flip ? 0 : 180 }}
            className="front-new"
          >
            Front Side
          </motion.div>
          <motion.div
            initial={{ rotateY: 180 }}
            animate={{ rotateY: flip ? 180 : 0 }}
            // style={{ display: flip ? "none" : "block" }}
            transition={{ duration: 0.7 }}
            className="back-new"
          >
            Back Side
          </motion.div>
          <button onClick={() => setFlip((prevState) => !prevState)}>
            Click me
          </button>
        </motion.div>
      </motion.div>
    </ReadingLayout>
  );
};

export default DailyOutlook;
