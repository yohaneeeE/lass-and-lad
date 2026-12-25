import type {
  ClassSchedule,
  EnrollmentStatus,
  FinanceRecord,
  PaymentStatus,
  Student,
  TutorialCenterData,
} from '../types';

const DEMO_STUDENTS: Student[] = [
  {
    id: 'STU-001',
    name: 'Liam Santos',
    gradeLevel: 'Grade 6',
    program: 'Math & Science Mastery',
    guardianName: 'Elena Santos',
    contact: '0917-555-0101',
    status: 'Active',
  },
  {
    id: 'STU-002',
    name: 'Chloe Reyes',
    gradeLevel: 'Grade 10',
    program: 'High School Algebra & Physics',
    guardianName: 'Marco Reyes',
    contact: '0918-555-0102',
    status: 'Active',
  },
  {
    id: 'STU-003',
    name: 'Noah Cruz',
    gradeLevel: 'Grade 4',
    program: 'English Reading & Writing',
    guardianName: 'Grace Cruz',
    contact: '0919-555-0103',
    status: 'Pending',
  },
  {
    id: 'STU-004',
    name: 'Mia Mendoza',
    gradeLevel: 'Grade 12',
    program: 'College Entrance Review',
    guardianName: 'carlos Mendoza',
    contact: '0920-555-0104',
    status: 'Active',
  },
  {
    id: 'STU-005',
    name: 'Ethan Bautista',
    gradeLevel: 'Grade 8',
    program: 'Math & Science Mastery',
    guardianName: 'Lorna Bautista',
    contact: '0921-555-0105',
    status: 'Completed',
  },
  {
    id: 'STU-006',
    name: 'Sofia Villanueva',
    gradeLevel: 'Grade 5',
    program: 'Singapore Math',
    guardianName: 'Ramon Villanueva',
    contact: '0922-555-0106',
    status: 'Active',
  },
];

const DEMO_SCHEDULES: ClassSchedule[] = [
  {
    id: 'CLS-101',
    subject: 'Math & Science Mastery (G6)',
    tutor: 'Ms. Angela Rivera',
    day: 'Mon / Wed / Fri',
    timeSlot: '03:30 PM - 05:00 PM',
    room: 'Room A',
    enrolledCount: 8,
  },
  {
    id: 'CLS-102',
    subject: 'High School Algebra & Physics',
    tutor: 'Mr. Daniel Torres',
    day: 'Tue / Thu',
    timeSlot: '04:00 PM - 06:00 PM',
    room: 'Room B',
    enrolledCount: 6,
  },
  {
    id: 'CLS-103',
    subject: 'English Reading & Writing',
    tutor: 'Ms. Clarisse Gomez',
    day: 'Mon / Wed',
    timeSlot: '02:00 PM - 03:30 PM',
    room: 'Room C',
    enrolledCount: 5,
  },
  {
    id: 'CLS-104',
    subject: 'College Entrance Review',
    tutor: 'Mr. Daniel Torres',
    day: 'Saturday',
    timeSlot: '09:00 AM - 12:00 PM',
    room: 'Main Hall',
    enrolledCount: 12,
  },
  {
    id: 'CLS-105',
    subject: 'Singapore Math (G5)',
    tutor: 'Ms. Angela Rivera',
    day: 'Tue / Thu',
    timeSlot: '02:30 PM - 04:00 PM',
    room: 'Room A',
    enrolledCount: 7,
  },
];

const DEMO_FINANCE: FinanceRecord[] = [
  {
    id: 'INV-2026-01',
    date: '2026-12-01',
    studentName: 'Liam Santos',
    description: 'December Monthly Tuition',
    amount: 3500,
    type: 'Tuition',
    status: 'Paid',
  },
  {
    id: 'INV-2026-02',
    date: '2026-12-03',
    studentName: 'Chloe Reyes',
    description: 'December Monthly Tuition',
    amount: 4200,
    type: 'Tuition',
    status: 'Paid',
  },
  {
    id: 'INV-2026-03',
    date: '2026-12-05',
    studentName: 'Noah Cruz',
    description: 'Registration & Workbook Kit',
    amount: 1800,
    type: 'Registration',
    status: 'Pending',
  },
  {
    id: 'INV-2026-04',
    date: '2026-12-08',
    studentName: 'Mia Mendoza',
    description: 'College Review Package',
    amount: 5500,
    type: 'Tuition',
    status: 'Paid',
  },
  {
    id: 'INV-2026-05',
    date: '2026-12-10',
    studentName: 'Sofia Villanueva',
    description: 'Singapore Math Modules',
    amount: 1200,
    type: 'Materials',
    status: 'Overdue',
  },
  {
    id: 'INV-2026-06',
    date: '2026-12-15',
    studentName: 'Sofia Villanueva',
    description: 'December Monthly Tuition',
    amount: 3200,
    type: 'Tuition',
    status: 'Paid',
  },
];

async function fetchSheetRange(
  spreadsheetId: string,
  range: string,
  apiKey: string
): Promise<string[][]> {
  const encodedRange = encodeURIComponent(range);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodedRange}?key=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Sheets API error (${response.status}): ${response.statusText}`);
  }
  const data = (await response.json()) as { values?: string[][] };
  return data.values ?? [];
}

function mapStudents(rows: string[][]): Student[] {
  return rows.map((row, idx) => ({
    id: row[0] || `STU-${String(idx + 1).padStart(3, '0')}`,
    name: row[1] || 'Unnamed Student',
    gradeLevel: row[2] || 'N/A',
    program: row[3] || 'General Tutorial',
    guardianName: row[4] || 'N/A',
    contact: row[5] || 'N/A',
    status: (row[6] as EnrollmentStatus) || 'Active',
  }));
}

function mapSchedules(rows: string[][]): ClassSchedule[] {
  return rows.map((row, idx) => ({
    id: row[0] || `CLS-${idx + 101}`,
    subject: row[1] || 'Tutorial Session',
    tutor: row[2] || 'TBA',
    day: row[3] || 'TBA',
    timeSlot: row[4] || 'TBA',
    room: row[5] || 'Room 1',
    enrolledCount: Number(row[6]) || 0,
  }));
}

function mapFinance(rows: string[][]): FinanceRecord[] {
  return rows.map((row, idx) => ({
    id: row[0] || `INV-${idx + 1}`,
    date: row[1] || '',
    studentName: row[2] || 'Unknown',
    description: row[3] || 'Tutorial Fee',
    amount: Number(String(row[4] ?? '0').replace(/[^0-9.-]+/g, '')) || 0,
    type: (row[5] as FinanceRecord['type']) || 'Tuition',
    status: (row[6] as PaymentStatus) || 'Pending',
  }));
}

export async function fetchTutorialCenterData(): Promise<TutorialCenterData> {
  const apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY as string | undefined;
  const spreadsheetId = import.meta.env.VITE_GOOGLE_SPREADSHEET_ID as string | undefined;

  if (!apiKey || !spreadsheetId) {
    return {
      students: DEMO_STUDENTS,
      schedules: DEMO_SCHEDULES,
      finance: DEMO_FINANCE,
      isDemoMode: true,
      lastSynced: new Date().toLocaleTimeString(),
    };
  }

  const studentsRange = (import.meta.env.VITE_STUDENTS_RANGE as string) || 'Students!A2:G';
  const classesRange = (import.meta.env.VITE_CLASSES_RANGE as string) || 'Classes!A2:G';
  const financeRange = (import.meta.env.VITE_FINANCE_RANGE as string) || 'Finance!A2:G';

  const [studentRows, classRows, financeRows] = await Promise.all([
    fetchSheetRange(spreadsheetId, studentsRange, apiKey),
    fetchSheetRange(spreadsheetId, classesRange, apiKey),
    fetchSheetRange(spreadsheetId, financeRange, apiKey),
  ]);

  return {
    students: mapStudents(studentRows),
    schedules: mapSchedules(classRows),
    finance: mapFinance(financeRows),
    isDemoMode: false,
    lastSynced: new Date().toLocaleTimeString(),
  };
}
