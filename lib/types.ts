export interface User {
  userId: string;
  walletAddress: string;
  username?: string;
  profilePictureUrl?: string;
  xp: number;
  level: number;
  createdAt: Date;
}

export interface Node {
  nodeId: string;
  nodeProvider: string;
  nodeType: 'WiFi' | 'Storage' | 'Compute';
  latitude: number;
  longitude: number;
  status: 'active' | 'inactive' | 'maintenance';
  reliabilityScore: number;
  estimatedReward: string;
  lastReported: Date;
}

export interface Quest {
  questId: string;
  title: string;
  description: string;
  rewardAmount: string;
  rewardCurrency: string;
  isActive: boolean;
  deadline?: Date;
  progress?: number;
  total?: number;
}

export interface Reward {
  rewardId: string;
  userId: string;
  nodeId?: string;
  amount: string;
  currency: string;
  transactionHash?: string;
  issuedAt: Date;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  walletAddress: string;
  xp: number;
  level: number;
  nodesReported: number;
}
