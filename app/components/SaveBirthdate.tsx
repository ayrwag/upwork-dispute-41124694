// app/components/SaveBirthdate.tsx
'use client';
import React, { useState, useEffect } from 'react';
import styles from './SaveBirthdate.module.css';
import CustomButton from './CustomButton';
import SunSign from './SunSign';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useTheme } from "next-themes";
import axios from 'axios';

interface SaveBirthdateProps {
    onBirthdateSaved: (zodiacSign: string, hasbirthdate: boolean) => void;
    initialSunSign?: string | null;
}

const sunSignData = [
    { sign: 'Aries', symbol: '♈︎', dateRange: 'Mar 21 - Apr 19', start: [3, 21], end: [4, 19] },
    { sign: 'Taurus', symbol: '♉︎', dateRange: 'Apr 20 - May 20', start: [4, 20], end: [5, 20] },
    { sign: 'Gemini', symbol: '♊︎', dateRange: 'May 21 - Jun 20', start: [5, 21], end: [6, 20] },
    { sign: 'Cancer', symbol: '♋︎', dateRange: 'Jun 21 - Jul 22', start: [6, 21], end: [7, 22] },
    { sign: 'Leo', symbol: '♌︎', dateRange: 'Jul 23 - Aug 22', start: [7, 23], end: [8, 22] },
    { sign: 'Virgo', symbol: '♍︎', dateRange: 'Aug 23 - Sep 22', start: [8, 23], end: [9, 22] },
    { sign: 'Libra', symbol: '♎︎', dateRange: 'Sep 23 - Oct 22', start: [9, 23], end: [10, 22] },
    { sign: 'Scorpio', symbol: '♏︎', dateRange: 'Oct 23 - Nov 21', start: [10, 23], end: [11, 21] },
    { sign: 'Sagittarius', symbol: '♐︎', dateRange: 'Nov 22 - Dec 21', start: [11, 22], end: [12, 21] },
    { sign: 'Capricorn', symbol: '♑︎', dateRange: 'Dec 22 - Jan 19', start: [12, 22], end: [1, 19] },
    { sign: 'Aquarius', symbol: '♒︎', dateRange: 'Jan 20 - Feb 18', start: [1, 20], end: [2, 18] },
    { sign: 'Pisces', symbol: '♓︎', dateRange: 'Feb 19 - Mar 20', start: [2, 19], end: [3, 20] }
];

const SaveBirthdate: React.FC<SaveBirthdateProps> = ({
    onBirthdateSaved,
    initialSunSign = null,
}) => {
    const [selectedSunSign, setSelectedSunSign] = useState(initialSunSign || '');
    const [month, setMonth] = useState('');
    const [day, setDay] = useState('');
    const [year, setYear] = useState(''); // Year is optional
    const [validDays, setValidDays] = useState<number[]>(Array.from({ length: 31 }, (_, i) => i + 1));
    const [isSunSignDisabled, setIsSunSignDisabled] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const token = useAuthConfig();
    const { theme, setTheme } = useTheme();

    const validateYear = (birthdate: string) => {
        const currentDate = new Date();
        const minDate = new Date();
        minDate.setFullYear(currentDate.getFullYear() - 150);
        const maxDate = new Date();
        maxDate.setFullYear(currentDate.getFullYear() - 18);

        const birthDateObj = new Date(birthdate);
        if (birthDateObj < minDate || birthDateObj > maxDate) {
            return 'Please enter a valid date and be 18 years old or over.';
        }
        return null;
    };

    const isLeapYear = (year: number) => {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    };

    const calculateSunSign = (month: number, day: number) => {
        const date = [month, day];
        const sign = sunSignData.find(({ start, end }) => {
            return (
                (date[0] === start[0] && date[1] >= start[1]) ||
                (date[0] === end[0] && date[1] <= end[1]) ||
                (date[0] > start[0] && date[0] < end[0])
            );
        });
        if (sign) {
            setSelectedSunSign(sign.sign);
            setIsSunSignDisabled(true);
        }
    };

    const handleMonthChange = (newMonth: string) => {
        setMonth(newMonth);
        const monthNum = parseInt(newMonth);

        if (monthNum === 2) {
            const yearNum = parseInt(year);
            const daysInFebruary = year && !isLeapYear(yearNum) ? 28 : 29;
            setValidDays(Array.from({ length: daysInFebruary }, (_, i) => i + 1));
        } else if ([4, 6, 9, 11].includes(monthNum)) {
            setValidDays(Array.from({ length: 30 }, (_, i) => i + 1));
        } else {
            setValidDays(Array.from({ length: 31 }, (_, i) => i + 1));
        }

        if (day) calculateSunSign(monthNum, parseInt(day));
    };

    const handleDayChange = (newDay: string) => {
        setDay(newDay);
        if (month) calculateSunSign(parseInt(month), parseInt(newDay));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!selectedSunSign && !month && !day) {
            setError('Please enter a birthdate or select a sun sign.');
            return;
        }

        if ((!month && day) || (month && !day)) {
            setError('Both Month and Day are required to update birthdate.');
            return;
        }

        // Use dummy year if no year is provided
        const birthdate = `${year || '1801'}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        
        // If the user provided a year, validate it
        if (year) {
            const yearError = validateYear(birthdate);
            if (yearError) {
                setError(yearError);
                return;
            }
        }
        
        try {
            const headers = createAuthHeaders(token);
            const response = await axios.put(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/birthdate`,
                { birthdate, sunsign: selectedSunSign },
                headers
            );
            setSuccess('Saved!');

            setTimeout(() => {
                onBirthdateSaved(response.data.zodiacSign, response.data.hasbirthdate);
                setSuccess(null);
            }, 1800);
        } catch (error) {
            console.error(error);
            setError('Failed to save birthdate. Please try again later.');
        }
    };

    useEffect(() => {
        if (!month || !day) {
            setIsSunSignDisabled(false);
        }
    }, [month, day]);

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <p className={styles.info}>Enter birthdate:</p>
            <div className={styles.dateGroup}>
                <div className={styles.inputWrapper}>
                    <label htmlFor="month">Month:</label>
                    <select
                        id="month"
                        value={month}
                        onChange={(e) => handleMonthChange(e.target.value)}
                    >
                        <option value="">MM</option>
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                                {i + 1}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={styles.inputWrapper}>
                    <label htmlFor="day">Day:</label>
                    <select
                        id="day"
                        value={day}
                        onChange={(e) => handleDayChange(e.target.value)}
                    >
                        <option value="">DD</option>
                        {validDays.map((dayNum) => (
                            <option key={dayNum} value={dayNum}>
                                {dayNum}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={styles.inputWrapper}>
                    <label htmlFor="year">Year (optional):</label>
                    {theme === "dark" ? (
                    <input
                        className={styles.inputDark}
                        type="text"
                        id="year"
                        placeholder="YYYY"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    />
                    ) : (
                      <input
                        type="text"
                        id="year"
                        placeholder="YYYY"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                      />
                    )}
                </div>
            </div>
            <div className={`${styles.inputWrapper} ${styles.selectWrapper}`}>
                <label htmlFor="sunSign">OR</label>
                <select
                    id="sunSign"
                    value={selectedSunSign}
                    onChange={(e) => setSelectedSunSign(e.target.value)}
                    disabled={isSunSignDisabled}
                    required
                >
                    <option value="">Select Your Sun Sign</option>
                    {sunSignData.map(({ sign, symbol, dateRange }) => (
                        <option key={sign} value={sign}>
                            {`${symbol} ${sign} (${dateRange})`}
                        </option>
                    ))}
                </select>
            </div>

            <SunSign sunSign={initialSunSign} month={month} day={day} />

            {error && <p className={styles.errorMessage}>{error}</p>}
            {success && <p className={styles.successMessage}>{success}</p>}

            <CustomButton type="submit" overrideStyles={{ width: '100%' }}>
                Save {isSunSignDisabled || (!isSunSignDisabled && !selectedSunSign) ? 'Birthdate & Sun Sign' : 'Sun Sign'}
            </CustomButton>
        </form>
    );
};

export default SaveBirthdate;
