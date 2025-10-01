'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Navigation } from '@/components/layout/Navigation';
import { MapView } from '@/components/map/MapView';
import { QuestsView } from '@/components/quests/QuestsView';
import { LeaderboardView } from '@/components/leaderboard/LeaderboardView';
import { ProfileView } from '@/components/profile/ProfileView';

type Tab = 'map' | 'quests' | 'leaderboard' | 'profile';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('map');

  const renderContent = () => {
    switch (activeTab) {
      case 'map':
        return <MapView />;
      case 'quests':
        return <QuestsView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <MapView />;
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        {renderContent()}
      </main>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
