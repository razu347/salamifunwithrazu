export interface User {
  id: string;
  name: string;
  mobile?: string;
  lastSpinAt?: number;
  spinCount: number;
}

export interface Spin {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  mobile?: string;
  createdAt: number;
}

export interface SpinSegment {
  amount: number;
  label: string;
  color: string;
  probability: number; // 0 to 1
}
