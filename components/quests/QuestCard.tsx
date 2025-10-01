'use client';

import { Quest } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Target, Clock, Award } from 'lucide-react';

interface QuestCardProps {
  quest: Quest;
}

export function QuestCard({ quest }: QuestCardProps) {
  const progress = quest.progress ?? 0;
  const total = quest.total ?? 1;
  const progressPercent = (progress / total) * 100;
  const isCompleted = progress >= total;

  return (
    <Card hover className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg">{quest.title}</h3>
            <p className="text-sm text-text-secondary mt-1">{quest.description}</p>
          </div>
        </div>
        {isCompleted && <Badge variant="success">Completed</Badge>}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Progress</span>
          <span className="font-medium">
            {progress} / {total}
          </span>
        </div>
        <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
          <div
            className="bg-accent h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-accent" />
          <span className="font-bold text-accent">
            {quest.rewardAmount} {quest.rewardCurrency}
          </span>
        </div>
        {quest.deadline && (
          <div className="flex items-center gap-1 text-sm text-text-secondary">
            <Clock className="w-4 h-4" />
            <span>{Math.ceil((quest.deadline.getTime() - Date.now()) / 86400000)}d left</span>
          </div>
        )}
      </div>

      <Button
        variant={isCompleted ? 'primary' : 'secondary'}
        className="w-full"
        disabled={!isCompleted}
      >
        {isCompleted ? 'Claim Reward' : 'In Progress'}
      </Button>
    </Card>
  );
}
