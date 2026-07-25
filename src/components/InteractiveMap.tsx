import { useEffect, useRef } from 'react';
import { MapPin, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface InteractiveMapProps {
  latitude: number;
  longitude: number;
  locationName: string;
}

export default function InteractiveMap({ latitude, longitude, locationName }: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    if (!mapInstanceRef.current) {
      // Initialize map
      const map = L.map(mapContainerRef.current, {
        zoomControl: true,
        scrollWheelZoom: false,
      }).setView([latitude, longitude], 14);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);

      const marker = L.marker([latitude, longitude]).addTo(map)
        .bindPopup(`<b>${locationName}</b><br>Lat: ${latitude}, Lng: ${longitude}`)
        .openPopup();

      mapInstanceRef.current = map;
      markerRef.current = marker;
    } else {
      // Update position
      const map = mapInstanceRef.current;
      map.setView([latitude, longitude], 14);
      if (markerRef.current) {
        markerRef.current.setLatLng([latitude, longitude])
          .setPopupContent(`<b>${locationName}</b><br>Lat: ${latitude}, Lng: ${longitude}`)
          .openPopup();
      }
    }
  }, [latitude, longitude, locationName]);

  const copyCoords = () => {
    navigator.clipboard.writeText(`${latitude}, ${longitude}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openGoogleMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`, '_blank');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        <div className="flex items-center space-x-1.5 font-medium text-slate-700 dark:text-slate-300">
          <MapPin className="w-4 h-4 text-emerald-5-00 text-emerald-600 dark:text-emerald-400" />
          <span>Lokasi & Peta GPS</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={copyCoords}
            className="flex items-center space-x-1 text-xs bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-lg transition-colors"
            title="Salin Koordinat"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            <span className="font-mono text-[11px]">{latitude}, {longitude}</span>
          </button>
          <button
            onClick={openGoogleMaps}
            className="flex items-center space-x-1 text-xs bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-lg font-medium transition-colors"
          >
            <span>Google Maps</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div 
        ref={mapContainerRef} 
        className="w-full h-48 rounded-xl border border-slate-300 dark:border-slate-700 overflow-hidden shadow-inner z-0" 
      />
    </div>
  );
}
