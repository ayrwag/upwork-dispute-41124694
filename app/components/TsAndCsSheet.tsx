// components/TsAndCsSheet.tsx
'use client';
import React, { useEffect, useRef } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import styles from './styles/TsAndCsSheet.module.css';

interface TsAndCsSheetProps {
  title: string;
  link: string;
}

const TsAndCsSheet: React.FC<TsAndCsSheetProps> = ({ title, link }) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && sheetRef.current) {
        const closeButton = sheetRef.current.querySelector('[data-dismiss]');
        if (closeButton) {
          (closeButton as HTMLElement).click();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <span className="text-blue-600 underline cursor-pointer">{title}</span>
      </SheetTrigger>
      <SheetContent side="right" ref={sheetRef} className={styles.modal}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        <SheetDescription>
          <iframe
            src={link}
            title={title}
            style={{ width: '100%', height: '90vh', border: 'none' }}
          />
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );
};

export default TsAndCsSheet;
