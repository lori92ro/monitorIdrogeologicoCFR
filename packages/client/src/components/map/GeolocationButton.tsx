import { useState } from 'react';

interface GeolocationButtonProps {
  onLocate: (lat: number, lon: number) => void;
}

export default function GeolocationButton({ onLocate }: GeolocationButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocate(pos.coords.latitude, pos.coords.longitude);
        setLoading(false);
      },
      () => setLoading(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="bg-white rounded-lg shadow-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
      title="Trova la mia posizione"
    >
      {loading ? 'Localizzazione...' : 'La mia posizione'}
    </button>
  );
}
