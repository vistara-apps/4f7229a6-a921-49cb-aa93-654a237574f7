'use client';

import { Node } from '@/lib/types';
import { X, MapPin, Wifi, HardDrive, Cpu, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface NodeDetailsModalProps {
  node: Node;
  onClose: () => void;
}

export function NodeDetailsModal({ node, onClose }: NodeDetailsModalProps) {
  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'WiFi':
        return <Wifi className="w-5 h-5" />;
      case 'Storage':
        return <HardDrive className="w-5 h-5" />;
      case 'Compute':
        return <Cpu className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      case 'maintenance':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="glass-card max-w-md w-full p-6 shadow-modal">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-white">
              {getNodeIcon(node.nodeType)}
            </div>
            <div>
              <h2 className="text-xl font-bold">{node.nodeProvider}</h2>
              <p className="text-sm text-text-secondary">{node.nodeType} Node</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-fg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Status</span>
            <Badge variant={getStatusVariant(node.status)}>
              {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Reliability Score</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="font-bold">{node.reliabilityScore}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Estimated Reward</span>
            <span className="font-bold text-accent">{node.estimatedReward}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Last Reported</span>
            <span className="text-sm">{node.lastReported.toLocaleDateString()}</span>
          </div>

          <div className="pt-4 space-y-2">
            <Button variant="primary" className="w-full">
              Navigate to Node
            </Button>
            <Button variant="secondary" className="w-full">
              Report Issue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
