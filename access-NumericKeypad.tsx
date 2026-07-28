// components/access/NumericKeypad.tsx
'use client';

interface NumericKeypadProps {
  onKeyPress: (key: string) => void;
}

export function NumericKeypad({ onKeyPress }: NumericKeypadProps) {
  const keys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['DEL', '0', 'OK'],
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {keys.map((row, rowIdx) => (
        <div key={rowIdx} className="contents">
          {row.map((key) => (
            <button
              key={key}
              onClick={() => onKeyPress(key)}
              className={`py-6 px-4 rounded-2xl font-bold text-2xl transition-all active:scale-95 ${
                key === 'OK'
                  ? 'bg-success text-white hover:bg-opacity-80 col-span-1'
                  : key === 'DEL'
                    ? 'bg-danger text-white hover:bg-opacity-80 col-span-1'
                    : 'bg-primary text-white hover:bg-opacity-80'
              }`}
            >
              {key === 'DEL' ? '← DEL' : key === 'OK' ? 'OK ✓' : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
