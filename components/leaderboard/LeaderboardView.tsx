'use client';

import { mockLeaderboard } from '@/lib/mock-data';
import { Card } from '@/components/ui/Card';
import { Trophy, Medal, Award } from 'lucide-react';

export function LeaderboardView() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-text-secondary font-bold">#{rank}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-white">
          <Trophy className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Leaderboard</h2>
          <p className="text-text-secondary">Top DePIN explorers</p>
        </div>
      </div>

      <div className="space-y-3">
        {mockLeaderboard.map((entry) => (
          <Card key={entry.rank} hover>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center">
                {getRankIcon(entry.rank)}
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold">{entry.username}</h3>
                <p className="text-sm text-text-secondary">{entry.walletAddress}</p>
              </div>
              
              <div className="text-right">
                <p className="font-bold text-accent">{entry.xp} XP</p>
                <p className="text-sm text-text-secondary">Level {entry.level}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
