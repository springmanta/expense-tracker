export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface Expense {
  id: number;
  description: string;
  amount: string;
  date: string;
  merchant: string;
  status: 'pending' | 'approved' | 'rejected';
  category: Category | null;
  created_at: string;
}

export interface ExpenseCreate {
  description: string;
  amount: number;
  date: string;
  merchant?: string;
  category_id?: number | null;
}
