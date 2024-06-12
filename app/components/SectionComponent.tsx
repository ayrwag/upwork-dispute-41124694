'use client';
import React from 'react';
import Image from 'next/image';
import styles from './styles/SectionComponent.module.css';

interface SectionProps {
    title?: string;
    imgSrc?: string;
    imgAlt?: string;
    imgPosition?: 'left' | 'right' | 'center';
    backgroundImage?: string;
    backgroundColor?: string;
    spacingBelow?: 'none' | 'narrow' | 'standard' | 'wide';
    roundedCorners?: 'none' | 'top' | 'bottom' | 'both';
    children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, imgSrc, imgAlt, imgPosition = 'center', backgroundImage, backgroundColor, spacingBelow = 'standard', roundedCorners = 'none', children }) => {
    const sectionStyle = {
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: backgroundColor || undefined,
        borderRadius: roundedCorners === 'none' ? '0' : roundedCorners === 'top' ? '8px 8px 0 0' : roundedCorners === 'bottom' ? '0 0 8px 8px' : '8px'
    };
    const contentClass = imgPosition === 'center' ? styles.centerContent : '';

    return (
        <div className={`${styles.section} ${styles[imgPosition]} ${styles[spacingBelow]}`} style={sectionStyle}>
            {imgSrc && (
                <div className={styles.imageContainer}>
                    <Image src={imgSrc} alt={imgAlt + ''} className={styles.sectionImage} width={500} height={300} />
                </div>
            )}
            <div className={`${styles.content} ${contentClass}`}>
                {title && <h2>{title}</h2>}
                {children && <p>{children}</p>}
            </div>
        </div>
    );
};

export default Section;
