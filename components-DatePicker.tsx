// components/dashboard/DatePicker.tsx
'use client';

import { useState } from 'react';
import { format, addDays, subDays } from 'date-fns';
import { es } from 'date-fns/locale';

interface DatePickerProps {
  onDateChange?: (date: Date) => void;
}

export function DatePicker({ onDateChange }: DatePickerProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateChange = (newDate: Date) => {
    setSelectedDate(newDate);
    onDateChange?.(newDate);
  };

  const today = new Date();
  const isToday = format(selectedDate, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd');

  return (
    <div className="card flex items-center justify-between gap-4 mb-6">
      {/* Previous Day Button */}
      <button
        onClick={() => handleDateChange(subDays(selectedDate, 1))}
        className="p-2 hover:bg-dark-border rounded-lg transition-colors flex-shrink-0"
        title="Día anterior"
      >
        ◀
      </button>

      {/* Date Display */}
      <div className="flex-1 text-center">
        <p className="text-sm text-dark-text opacity-70 mb-1">
          {isToday ? 'Hoy' : 'Seleccionado'}
        </p>
        <h3 className="text-lg font-semibold text-dark-text">
          {format(selectedDate, "EEEE, d 'de' MMMM", { locale: es })}
        </h3>
        <p className="text-xs text-dark-text opacity-60 mt-1">
          {format(selectedDate, 'yyyy-MM-dd')}
        </p>
      </div>

      {/* Next Day Button */}
      <button
        onClick={() => handleDateChange(addDays(selectedDate, 1))}
        className="p-2 hover:bg-dark-border rounded-lg transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isToday}
        title={isToday ? 'No puedes ir al futuro' : 'Día siguiente'}
      >
        ▶
      </button>

      {/* Today Button */}
      {!isToday && (
        <button
          onClick={() => handleDateChange(new Date())}
          className="px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-opacity-80 transition-colors flex-shrink-0"
        >
          Hoy
        </button>
      )}
    </div>
  );
}
