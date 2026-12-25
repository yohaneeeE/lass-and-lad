export type UserRole = 'admin' | 'tutor' | 'parent';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Student {
  id: number;
  student_code: string;
  first_name: string;
  last_name: string;
  grade_level: string;
  status: 'Active' | 'Inactive' | 'Graduated' | 'Archived';
}

export interface FinancialSummary {
  collected_revenue: number;
  pending_verification: number;
  tutor_compensation: number;
  operating_expenses: number;
  monthly_rent: number;
  gross_profit: number;
  estimated_net_profit: number;
}
