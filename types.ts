
export enum MoveType {
  KNOW_YOURSELF = '掌控自我',
  REASONING = '决策推理',
  TEAM_BUILDING = '团队构建',
  SCALING = '规模扩张',
  POWER_PLAYS = '巅峰博弈'
}

export interface StrategyIssue {
  id: string;
  title: string;
  urgency: number; // 0-10
  investigate: string;
  solve: string;
  implement: string;
  status: 'pending' | 'resolved';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  type: '雄狮' | '绵羊';
  loveLanguage: string;
  equity: number;
}

export interface Metric {
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
}
