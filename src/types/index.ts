export type TabType = 'overview' | 'students' | 'schedules' | 'finance';

export type EnrollmentStatus = 'Active' | 'Pending' | 'Completed' | 'Inactive';
export type PaymentStatus = 'Paid' | 'Pending' | 'Overdue';

export interface Student {
  id: string;
  name: string;
  gradeLevel: string;
  program: string;
  guardianName: string;
  contact: string;
  status: EnrollmentStatus;
}

export interface ClassSchedule {
  id: string;
  subject: string;
  tutor: string;
  day: string;
  timeSlot: string;
  room: string;
  enrolledCount: number;
}

export interface FinanceRecord {
  id: string;
  date: string;
  studentName: string;
  description: string;
  amount: number;
  type: 'Tuition' | 'Materials' | 'Registration';
  status: PaymentStatus;
}

export interface TutorialCenterData {
  students: Student[];
  schedules: ClassSchedule[];
  finance: FinanceRecord[];
  isDemoMode: boolean;
  lastSynced: string;
}
