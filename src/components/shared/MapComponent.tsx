import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Fix for Leaflet default icon in Vite/Webpack
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Reset the default icon options
const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapComponentProps {
  lat: number;
  lng: number;
  popupText: string;
  className?: string;
}

export default function MapComponent({ lat, lng, popupText, className = "h-64 rounded-xl" }: MapComponentProps) {
  return (
    <div className={`w-full overflow-hidden relative z-0 ${className}`}>
      <MapContainer 
        center={[lat, lng]} 
        zoom={15} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        {/* Using CartoDB Dark Matter for dark theme consistency */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>
            <div className="text-zinc-900 font-bold">
                {popupText}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      
      {/* Overlay for rounded corners and visual integration */}
      <div className="absolute inset-0 pointer-events-none rounded-xl border border-zinc-700/50 shadow-inner z-[400]" />
    </div>
  );
}
