// app/components/ThreeColumnSectionComponent.tsx
'use client';
import React, { ReactNode, CSSProperties } from 'react';
import Image from 'next/image';
import styles from './styles/ThreeColumnSectionComponent.module.css';
import CustomButton from './CustomButton';
import { useDeviceType } from '../hooks/useDeviceType';

interface Column {
    type: 'text' | 'image' | 'children';
    content?: string;
    header?: string;
    alt?: string;
    button? : { text: string, onClick: () => void };
}

interface ThreeColumnSectionProps {
    columns: Column[];
    backgroundColor?: string;
    backgroundOpacity?: number;
    spacingBelow?: 'none' | 'narrow' | 'standard' | 'wide';
    roundedCorners?: 'none' | 'top' | 'bottom' | 'both';
    children?: ReactNode | ReactNode[];
    imageWidth?: number;
    imageHeight?: number;
    extraPadding?: number;
}

const ThreeColumnSection: React.FC<ThreeColumnSectionProps> = ({
    columns,
    backgroundColor,
    backgroundOpacity = 1,
    spacingBelow = 'standard',
    roundedCorners = 'none',
    children,
    imageWidth = 866,
    imageHeight = 300,
    extraPadding = 0,
}) => {
    const deviceType = useDeviceType();
    const isMobile = deviceType === 'mobile';

    const rgbaBackgroundColor = backgroundColor
        ? `rgba(${parseInt(backgroundColor.slice(1, 3), 16)}, ${parseInt(backgroundColor.slice(3, 5), 16)}, ${parseInt(backgroundColor.slice(5, 7), 16)}, ${backgroundOpacity})`
        : undefined;

    const sectionStyle: CSSProperties = {
        backgroundColor: rgbaBackgroundColor,
        paddingBottom:
            spacingBelow === 'none'
                ? '0'
                : spacingBelow === 'narrow'
                ? '1rem'
                : spacingBelow === 'standard'
                ? '2rem'
                : '4rem',
        borderRadius:
            roundedCorners === 'none'
                ? '0'
                : roundedCorners === 'top'
                ? '8px 8px 0 0'
                : roundedCorners === 'bottom'
                ? '0 0 8px 8px'
                : '8px',
        flexDirection: isMobile ? 'column' : 'row' as 'column' | 'row',
    };

    return (
        <div className={`${styles.section} ${styles[spacingBelow]}`} style={sectionStyle}>
            {columns.map((column, index) => (
                <div
                    key={index}
                    className={styles.column}
                    style={{
                        paddingBottom: extraPadding ? extraPadding : undefined,
                        width: isMobile ? '100%' : '30%',
                        marginBottom: isMobile ? '1rem' : '0',
                    }}
                >
                    {column.type === 'text' ? (
                        <>
                            {column.header && <h3>{column.header}</h3>}
                            <p>{column.content}</p>
                        </>
                    ) : column.type === 'children' ? (
                        <>
                            {column.header && <h3>{column.header}</h3>}
                            {children}
                        </>
                    ) : (
                        <Image
                            src={column.content!}
                            alt={column.alt || ''}
                            className={styles.sectionImage}
                            width={imageWidth}
                            height={imageHeight}
                        />
                    )}
                    {column.button && (
                        <CustomButton type='action' onClick={column.button.onClick}>
                            {column.button.text}
                        </CustomButton>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ThreeColumnSection;
