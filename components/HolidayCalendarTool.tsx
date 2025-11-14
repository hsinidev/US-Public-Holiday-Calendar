
import React, { useState, useEffect, useMemo } from 'react';
import { getUSFederalHolidays, Holiday } from '../services/holidayService';

const HolidayCalendarTool: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number>(currentYear);
  const [holidays, setHolidays] = useState<Holiday[]>([]);

  useEffect(() => {
    setHolidays(getUSFederalHolidays(year));
  }, [year]);
  
  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newYear = parseInt(e.target.value, 10);
    if (!isNaN(newYear) && newYear > 1800 && newYear < 3000) {
        setYear(newYear);
    } else if (e.target.value === '') {
        setYear(currentYear);
    }
  };

  const formattedHolidays = useMemo(() => {
    return holidays.map(holiday => ({
      ...holiday,
      dateString: holiday.date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
      }),
      dayOfWeek: holiday.date.toLocaleDateString('en-US', { weekday: 'long' }),
    }));
  }, [holidays]);

  return (
    <section id="calendar-tool" className="bg-gray-900 bg-opacity-70 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 md:p-8 shadow-lg shadow-cyan-500/10">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">US Federal Holiday Calendar</h1>
        <p className="mt-2 text-lg text-gray-300">Instantly calculate official US holidays for any year.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
        <label htmlFor="year-input" className="text-lg font-medium text-gray-200">Select Year:</label>
        <input
          id="year-input"
          type="number"
          value={year}
          onChange={handleYearChange}
          className="bg-gray-800 border border-gray-600 text-white placeholder-gray-400 text-lg rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-48 p-2.5 text-center transition-all duration-200"
          placeholder="e.g., 2024"
          min="1870"
          max="2999"
          aria-label="Year Input"
        />
      </div>

      <div className="space-y-3">
        {formattedHolidays.map((holiday, index) => (
          <div key={index} className="flex flex-col sm:flex-row items-baseline justify-between p-4 bg-gray-800/50 hover:bg-gray-800/80 transition-colors duration-200 rounded-lg border border-transparent hover:border-blue-500/50">
            <p className="font-semibold text-white text-lg">{holiday.name}</p>
            <div className="flex items-baseline gap-4 mt-1 sm:mt-0">
              <p className="text-gray-300">{holiday.dateString}</p>
              <p className="text-blue-400 font-medium text-sm sm:text-base">{holiday.dayOfWeek}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HolidayCalendarTool;