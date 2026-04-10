export interface Transaction {
  id: string;
  type: 'CR' | 'DB';
  amount: number;
  label: string;
  description: string[];
  date: string;
  time?: string;
}
