'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { mockNodes } from '@/lib/mock-data';
import { Node } from '@/lib/types';
import { NodeDetailsModal } from './NodeDetailsModal';

const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

export function MapView() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number]>([37.7749, -122.4194]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[500px] glass-card flex items-center justify-center">
        <p className="text-text-secondary">Loading map...</p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-card">
        <MapContainer
          center={userLocation}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {mockNodes.map((node) => (
            <Marker
              key={node.nodeId}
              position={[node.latitude, node.longitude]}
              eventHandlers={{
                click: () => setSelectedNode(node),
              }}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-fg">{node.nodeProvider}</h3>
                  <p className="text-sm text-text-secondary">{node.nodeType}</p>
                  <p className="text-sm text-accent font-medium mt-1">
                    {node.estimatedReward}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      
      {selectedNode && (
        <NodeDetailsModal
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </>
  );
}
