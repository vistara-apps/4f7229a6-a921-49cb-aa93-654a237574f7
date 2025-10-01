'use client';

import { useState } from 'react';
import { Map, Trophy, Target, User } from 'lucide-react';

type Tab = 'map' | 'quests' | 'leaderboard' | 'profile';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'map' as Tab, label: 'Map', icon: Map },
    { id: 'quests' as Tab, label: 'Quests', icon: Target },
    { id: 'leaderboard' as Tab, label: 'Leaderboard', icon: Trophy },
    { id: 'profile' as Tab, label: 'Profile', icon: User },
  ];
  
  return (
    <nav className="glass-card fixed bottom-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-accent text-white' : 'text-text-secondary hover:text-fg'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
