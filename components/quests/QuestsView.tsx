'use client';

import { mockQuests } from '@/lib/mock-data';
import { QuestCard } from './QuestCard';
import { Target } from 'lucide-react';

export function QuestsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-white">
          <Target className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Active Quests</h2>
          <p className="text-text-secondary">Complete quests to earn rewards</p>
        </div>
      </div>

      <div className="grid gap-4">
        {mockQuests.map((quest) => (
          <QuestCard key={quest.questId} quest={quest} />
        ))}
      </div>
    </div>
  );
}
