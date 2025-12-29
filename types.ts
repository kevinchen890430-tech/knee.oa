export interface ComparisonItem {
  category: string;
  nhi: string; // National Health Insurance
  selfPay: string; // Self-pay Physical Therapy
  icon: React.ReactNode;
}

export interface RiskFactor {
  title: string;
  description: string;
}

export interface Symptom {
  title: string;
  severity: number; // 1-10
}