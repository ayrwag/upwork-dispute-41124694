// app/components/CurrentMembership.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useUserStore } from '../store/userStore';
import styles from './Membership.module.css';
import Section from './SectionComponent';

const CurrentMembership: React.FC = () => {
    const currentMembership = useUserStore((state) => state.currentMembership);
    let image;

    if (!currentMembership) {
        return null;
    }

    switch (currentMembership.MembershipType.name) {
        case 'Zephyr Member':
            image = '/mem/zephyr.png';
            break;
        case 'Celestial Member':
            image = '/mem/celestial.png';
            break;
        case 'Ethereal Member':
            image = '/mem/ethereal.png';
            break;
        case 'Astral Member':
            image = '/mem/astral.png';
            break;
        case 'Infinite Skies Member':
            image = '/mem/infiniteskies.png';
            break;
        case 'One Month Membership':
        case 'Two Month Membership':
        case 'Three Month Membership':
            image = '/mem/freespirit.png';
            break;
        default:
            image = '/mem/zephyr.png';
            break;
    }
    
    return (
        <div className={styles.section}>
            <Section 
                title='Current Membership' 
                imgSrc={image} imgSize='standard' imgAlt={currentMembership.MembershipType.name} imgPosition='left' 
                backgroundColor="#f0f0f0" backgroundOpacity={0.2}
                spacingBelow="narrow" roundedCorners="both" 
            >
                <p className={styles.p}>Membership type: {currentMembership?.MembershipType.name}</p>
                <p className={styles.p}>Started: {currentMembership?.startdateutc ? new Date(currentMembership.startdateutc).toLocaleDateString('en-US') : ''}</p>
                <p className={styles.p}>Ending: {currentMembership?.enddateutc ? new Date(currentMembership.enddateutc).toLocaleDateString('en-US') : ''}</p>
            </Section>
        </div>
    );
};

export default CurrentMembership;