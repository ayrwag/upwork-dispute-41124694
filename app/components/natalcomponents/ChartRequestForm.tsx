// app/components/natalcomponents/ChartRequestForm.tsx
import React, { useState } from 'react';
import styles from '../../natalchart/Page.module.css';
import SetLocationForm from '../SetLocation';
import { ChartRequestData } from '../../hooks/useNatalChart';

interface ChartRequestFormProps {
  onSubmit: (data: ChartRequestData) => Promise<void>;
  isLoading: boolean;
}

const ChartRequestForm: React.FC<ChartRequestFormProps> = ({ 
  onSubmit,
  isLoading
}) => {
  const [formData, setFormData] = useState<ChartRequestData>({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    day: new Date().getDate(),
    hour: 12,
    minute: 0,
    second: 0,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    latitude: 0,
    longitude: 0,
    locationtext: ''
  });

  // Selected location state
  const [selectedLocation, setSelectedLocation] = useState<string>('');

  // Date and time input states
  const [dateInput, setDateInput] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  });
  const [timeInput, setTimeInput] = useState('12:00');

  // Input handlers
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDateInput(newDate);
    
    if (newDate) {
      const [year, month, day] = newDate.split('-').map(Number);
      setFormData(prev => ({
        ...prev,
        year,
        month,
        day
      }));
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    setTimeInput(newTime);
    
    if (newTime) {
      const [hour, minute] = newTime.split(':').map(Number);
      setFormData(prev => ({
        ...prev,
        hour,
        minute
      }));
    }
  };

  const handleLocationSaved = (locationData: any) => {
    setFormData(prev => ({
      ...prev,
      latitude: locationData.latitude,
      longitude: locationData.longitude,
      locationtext: locationData.locationtext
    }));
    setSelectedLocation(locationData.displayname);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.chartForm}>
      <h2>Generate Your Natal Chart</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="birth-date">Birth Date</label>
        <input
          id="birth-date"
          type="date"
          value={dateInput}
          onChange={handleDateChange}
          required
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="birth-time">Birth Time</label>
        <input
          id="birth-time"
          type="time"
          value={timeInput}
          onChange={handleTimeChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="birth-location">Birth Location</label>
        <SetLocationForm 
          onLocationSaved={handleLocationSaved}
          locationType="birth"
          useCompactStyling={true}
          showSaveButton={false}
        />
      </div>

      <button 
        type="submit" 
        className={styles.submitButton}
        disabled={!selectedLocation || isLoading}
      >
        {isLoading ? 'Generating...' : 'Generate Chart'}
      </button>
    </form>
  );
};

export default ChartRequestForm;
