'use client';

import { Wallet, ConnectWallet } from '@coinbase/onchainkit/wallet';
import { MapPin } from 'lucide-react';

export function Header() {
  return (
    <header className="glass-card sticky top-0 z-50 mb-6">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">DePIN Mapper</h1>
              <p className="text-xs text-text-secondary">Discover & Earn</p>
            </div>
          </div>
          
          <Wallet>
            <ConnectWallet className="btn-primary">
              <span className="text-sm">Connect Wallet</span>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
