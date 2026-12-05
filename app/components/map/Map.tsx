'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';

export default function Map({ className = 'h-105' }: { className?: string }) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [unavailable, setUnavailable] = useState(!MAPBOX_TOKEN);

  useEffect(() => {
    if (!MAPBOX_TOKEN || !mapContainerRef.current || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const lng = 20.4573;
    const lat = 44.8176;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/standard',
      center: [lng, lat],
      zoom: 11,
      interactive: false,
      attributionControl: false,
      config: {
        basemap: {
          theme: 'monochrome',
          lightPreset: 'night',
          show3dObjects: false,
        },
      },
    });

    map.on('error', (e) => {
      const status = (e.error as { status?: number } | undefined)?.status;
      if (status === 401 || status === 403) setUnavailable(true);
    });

    map.addControl(new mapboxgl.AttributionControl({ compact: true }));

    const markerEl = document.createElement('div');
    markerEl.className = 'custom-marker';
    markerEl.style.width = '42px';
    markerEl.style.height = '42px';
    markerEl.style.backgroundImage = 'url(/map_pin.svg)';
    markerEl.style.backgroundSize = 'contain';
    markerEl.style.backgroundRepeat = 'no-repeat';
    markerEl.style.backgroundPosition = 'center';
    markerEl.style.cursor = 'default';

    new mapboxgl.Marker({
      element: markerEl,
      anchor: 'bottom',
    })
      .setLngLat([lng, lat])
      .addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div className='absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-full bg-ink/75 px-4 py-2 text-sm text-paper backdrop-blur'>
        <span className='h-2 w-2 rounded-full bg-yellow' aria-hidden='true' />
        <span className='text-paper/60'>Address</span> Belgrade, Serbia
      </div>
      <div ref={mapContainerRef} className='h-full w-full overflow-hidden bg-ink' />
      {unavailable && (
        <div className='absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-sm text-paper'>
          {process.env.NODE_ENV === 'production'
            ? 'Belgrade, Serbia'
            : 'Map unavailable. Set NEXT_PUBLIC_MAPBOX_TOKEN in .env.local.'}
        </div>
      )}
    </div>
  );
}
