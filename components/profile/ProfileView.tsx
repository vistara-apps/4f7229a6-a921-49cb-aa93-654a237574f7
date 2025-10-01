'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Award, MapPin, TrendingUp } from 'lucide-react';
import { Wallet, ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity, Name, Avatar, Address } from '@coinbase/onchainkit/identity';

export function ProfileView() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white">
            <User className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <Wallet>
              <Identity>
                <Name className="font-bold text-xl" />
                <Address className="text-sm text-text-secondary" />
              </Identity>
            </Wallet>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">1,250</p>
            <p className="text-sm text-text-secondary">XP</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">8</p>
            <p className="text-sm text-text-secondary">Level</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">42</p>
            <p className="text-sm text-text-secondary">Nodes</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-accent" />
          Recent Achievements
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">First Discovery</span>
            <span className="text-sm font-medium">+10 XP</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Node Reporter</span>
            <span className="text-sm font-medium">+50 XP</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">WiFi Hunter</span>
            <span className="text-sm font-medium">+0.1 ETH</span>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          Statistics
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Nodes Discovered</span>
            <span className="font-bold">42</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Nodes Verified</span>
            <span className="font-bold">28</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Total Rewards</span>
            <span className="font-bold text-accent">2.5 ETH</span>
          </div>
        </div>
      </Card>

      <Wallet>
        <ConnectWallet>
          <Button variant="primary" className="w-full">
            Connect Wallet
          </Button>
        </ConnectWallet>
      </Wallet>
    </div>
  );
}
