// app/components/SectionComponent.tsx
'use client';
import React, { CSSProperties } from 'react';
import Image from 'next/image';
import styles from './styles/SectionComponent.module.css';
import { useDeviceType } from '../hooks/useDeviceType';

interface SectionProps {
    title?: string;
    imgSrc?: string;
    imgAlt?: string;
    imgPosition?: 'left' | 'right' | 'center';
    backgroundImage?: string;
    backgroundColor?: string;
    backgroundOpacity?: number;
    spacingBelow?: 'none' | 'narrow' | 'standard' | 'wide';
    roundedCorners?: 'none' | 'top' | 'bottom' | 'both';
    imgSize?: 'smaller' | 'small' | 'standard' | 'large' | 'larger';
    children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
    title,
    imgSrc,
    imgAlt,
    imgPosition = 'center',
    backgroundImage,
    backgroundColor,
    backgroundOpacity = 1,
    spacingBelow = 'standard',
    roundedCorners = 'none',
    imgSize = 'standard',
    children
}) => {
    const deviceType = useDeviceType();
    const isMobile = deviceType === 'mobile';

    const rgbaBackgroundColor = backgroundColor
        ? `rgba(${parseInt(backgroundColor.slice(1, 3), 16)}, ${parseInt(backgroundColor.slice(3, 5), 16)}, ${parseInt(backgroundColor.slice(5, 7), 16)}, ${backgroundOpacity})`
        : undefined;

    const sectionStyle: CSSProperties = {
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: rgbaBackgroundColor,
        paddingBottom: spacingBelow === 'none' ? '0' : spacingBelow === 'narrow' ? '1rem' : spacingBelow === 'standard' ? '2rem' : '4rem',
        borderRadius: roundedCorners === 'none' ? '0' : roundedCorners === 'top' ? '8px 8px 0 0' : roundedCorners === 'bottom' ? '0 0 8px 8px' : '8px',
        flexDirection: isMobile ? 'column' : imgPosition === 'center' ? 'column' : 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const imageDimensions = {
        smaller: { width: 200, height: 120 },
        small: { width: 350, height: 210 },
        standard: { width: 500, height: 300 },
        large: { width: 650, height: 390 },
        larger: { width: 800, height: 480 }
    };

    return (
        <div className={`${styles.section} ${styles[imgPosition]} ${styles[spacingBelow]}`} style={sectionStyle}>
            {imgSrc && (
                <div className={styles.imageContainer} style={{ textAlign: isMobile ? 'center' : undefined }}>
                    <Image
                        src={imgSrc}
                        alt={imgAlt || ''}
                        className={styles.sectionImage}
                        width={imageDimensions[imgSize].width}
                        height={imageDimensions[imgSize].height}
                        priority
                    />
                </div>
            )}
            <div className={`${styles.content} ${imgPosition === 'center' ? styles.centerContent : ''}`} style={{ width: isMobile ? '100%' : 'auto', textAlign: isMobile ? 'center' : undefined }}>
                {title && <h2>{title}</h2>}
                {children}
            </div>
        </div>
    );
};

export default Section;
