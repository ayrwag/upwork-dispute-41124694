'use client';
import React from 'react';
import Image from 'next/image';
import styles from './styles/ThreeColumnSectionComponent.module.css';

interface Column {
    type: 'text' | 'image';
    content: string;
    header?: string;
    alt?: string;
}

interface ThreeColumnSectionProps {
    columns: Column[];
    backgroundColor?: string;
    backgroundOpacity?: number; // New prop for background opacity
    spacingBelow?: 'none' | 'narrow' | 'standard' | 'wide';
    roundedCorners?: 'none' | 'top' | 'bottom' | 'both';
}

const ThreeColumnSection: React.FC<ThreeColumnSectionProps> = ({ columns, backgroundColor, backgroundOpacity = 1, spacingBelow = 'standard', roundedCorners = 'none' }) => {
    const rgbaBackgroundColor = backgroundColor
        ? `rgba(${parseInt(backgroundColor.slice(1, 3), 16)}, ${parseInt(backgroundColor.slice(3, 5), 16)}, ${parseInt(backgroundColor.slice(5, 7), 16)}, ${backgroundOpacity})`
        : undefined;

    const sectionStyle = {
        backgroundColor: rgbaBackgroundColor,
        paddingBottom: spacingBelow === 'none' ? '0' : spacingBelow === 'narrow' ? '1rem' : spacingBelow === 'standard' ? '2rem' : '4rem',
        borderRadius: roundedCorners === 'none' ? '0' : roundedCorners === 'top' ? '8px 8px 0 0' : roundedCorners === 'bottom' ? '0 0 8px 8px' : '8px'
    };

    return (
        <div className={`${styles.section} ${styles[spacingBelow]}`} style={sectionStyle}>
            {columns.map((column, index) => (
                <div key={index} className={styles.column}>
                    {column.type === 'text' ? (
                        <>
                            {column.header && <h3>{column.header}</h3>}
                            <p>{column.content}</p>
                        </>
                    ) : (
                        <Image src={column.content} alt={column.alt || ''} className={styles.sectionImage} width={866} height={300} />
                    )}
                </div>
            ))}
        </div>
    );
};

export default ThreeColumnSection;
