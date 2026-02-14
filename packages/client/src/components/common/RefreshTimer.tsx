import { useState, useEffect } from 'react';

const REFRESH_INTERVAL = 300; // 5 minutes in seconds

export default function RefreshTimer() {
  const [seconds, setSeconds] = useState(REFRESH_INTERVAL);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          window.location.reload();
          return REFRESH_INTERVAL;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <span className="text-xs text-gray-400" title="Tempo al prossimo aggiornamento">
      {minutes}:{secs.toString().padStart(2, '0')}
    </span>
  );
}
