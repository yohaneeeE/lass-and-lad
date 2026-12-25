import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type Tab = 'overview' | 'students' | 'tutors' | 'schedules' | 'attendance' | 'payments' | 'finances';

interface StudentItem {
  code: string;
  name: string;
  grade: string;
  parent: string;
  status: 'Active' | 'Inactive' | 'Graduated';
}

interface TutorItem {
  id: string;
  name: string;
  subjects: string;
  hourlyRate: number;
  hoursTaught: number;
  status: 'Active' | 'Inactive';
}

interface ScheduleItem {
  id: string;
  student: string;
  tutor: string;
  subject: string;
  day: string;
  time: string;
}

interface AttendanceItem {
  date: string;
  student: string;
  tutor: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused' | 'Cancelled';
}

interface PaymentItem {
  id: string;
  student: string;
  amount: number;
  method: 'GCash' | 'Maya' | 'Cash' | 'Bank Transfer';
  status: 'Pending Verification' | 'Paid' | 'Rejected';
}

const STORAGE_KEY = 'lass_and_lad_data_v1';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    .layout { display: flex; min-height: 100vh; background: #f4f6fb; }
    .sidebar { width: 240px; background: #0f172a; color: #e2e8f0; padding: 24px 16px; display: flex; flex-direction: column; gap: 6px; }
    .brand { font-size: 1.1rem; font-weight: 700; color: #fff; padding: 0 10px 16px; border-bottom: 1px solid #1e293b; margin-bottom: 8px; }
    .brand small { display: block; font-size: 0.75rem; color: #94a3b8; font-weight: 400; margin-top: 2px; }
    .nav-btn { text-align: left; background: transparent; border: none; color: #cbd5e1; padding: 10px 12px; border-radius: 8px; cursor: pointer; font-size: 0.9rem; font-weight: 500; }
    .nav-btn:hover { background: #1e293b; color: #fff; }
    .nav-btn.active { background: #2563eb; color: #fff; font-weight: 600; }
    .main { flex: 1; padding: 28px; max-width: 1150px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px; }
    .badge { padding: 6px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 600; background: #fef3c7; color: #b45309; }
    .badge.live { background: #dcfce7; color: #15803d; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px 20px; }
    .card span { color: #64748b; font-size: 0.85rem; display: block; margin-bottom: 6px; }
    .card strong { font-size: 1.45rem; color: #0f172a; }
    .panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 20px; }
    .panel h2 { font-size: 1.05rem; margin-bottom: 14px; }
    .form-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; align-items: center; }
    input, select { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.88rem; }
    .btn { padding: 8px 14px; border-radius: 8px; border: none; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; font-size: 0.85rem; }
    .btn.sm { padding: 5px 10px; font-size: 0.78rem; }
    .btn.success { background: #16a34a; }
    .btn.danger { background: #dc2626; }
    .error-msg { background: #fee2e2; color: #b91c1c; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; font-size: 0.86rem; }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
    th { color: #64748b; font-size: 0.78rem; text-transform: uppercase; }
    .pill { padding: 3px 9px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; background: #e2e8f0; color: #334155; }
    .pill.paid, .pill.active, .pill.present { background: #dcfce7; color: #15803d; }
    .pill.pending { background: #fef3c7; color: #b45309; }
    .pill.rejected, .pill.absent { background: #fee2e2; color: #b91c1c; }
    @media (max-width: 768px) { .layout { flex-direction: column; } .sidebar { width: 100%; flex-direction: row; overflow-x: auto; } }
  `],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="brand">
          Lass &amp; Lad
          <small>Tutorial Center (K–6)</small>
        </div>
        <button class="nav-btn" [class.active]="tab() === 'overview'" (click)="tab.set('overview')">Overview</button>
        <button class="nav-btn" [class.active]="tab() === 'students'" (click)="tab.set('students')">Students</button>
        <button class="nav-btn" [class.active]="tab() === 'tutors'" (click)="tab.set('tutors')">Tutors &amp; Payroll</button>
        <button class="nav-btn" [class.active]="tab() === 'schedules'" (click)="tab.set('schedules')">Schedules</button>
        <button class="nav-btn" [class.active]="tab() === 'attendance'" (click)="tab.set('attendance')">Attendance</button>
        <button class="nav-btn" [class.active]="tab() === 'payments'" (click)="tab.set('payments')">Payments</button>
        <button class="nav-btn" [class.active]="tab() === 'finances'" (click)="tab.set('finances')">Finances &amp; Rates</button>
      </aside>

      <main class="main">
        <div class="header">
          <h1>Lass &amp; Lad Tutorial Center</h1>
          <span class="badge" [class.live]="!apiOffline()">
            {{ apiOffline() ? 'Backend Waking Up' : 'Connected to Laravel API' }}
          </span>
        </div>

        <div class="kpi-grid">
          <div class="card"><span>Active Students</span><strong>{{ students().length }}</strong></div>
          <div class="card"><span>Collected Revenue</span><strong>PHP {{ collectedRevenue() | number:'1.2-2' }}</strong></div>
          <div class="card"><span>Tutor Compensation</span><strong>PHP {{ totalTutorComp() | number:'1.2-2' }}</strong></div>
          <div class="card"><span>Est. Net Profit</span><strong>PHP {{ estimatedNetProfit() | number:'1.2-2' }}</strong></div>
        </div>

        @if (tab() === 'overview') {
          <div class="panel">
            <h2>Business Summary</h2>
            <p style="color:#475569;font-size:0.92rem;margin-bottom:10px;">
              All changes are saved automatically in your browser. Use the sidebar to manage K–6 students, tutors, Mon–Sat schedules (with conflict prevention), attendance, and payment verification.
            </p>
            <p style="color:#64748b;font-size:0.85rem;">
              Pending Verification: <strong>PHP {{ pendingVerification() | number:'1.2-2' }}</strong> &bull;
              Monthly Rent: <strong>PHP {{ monthlyRent() | number:'1.2-2' }}</strong> &bull;
              Standard Rate: <strong>PHP {{ tutorialRate() }}/hr</strong>
            </p>
          </div>
        }

        @if (tab() === 'students') {
          <div class="panel">
            <h2>Enroll Student (K–6)</h2>
            <div class="form-row">
              <input [(ngModel)]="newStudentName" placeholder="Student Full Name" />
              <select [(ngModel)]="newStudentGrade">
                <option>Kindergarten</option><option>Grade 1</option><option>Grade 2</option>
                <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option>
              </select>
              <input [(ngModel)]="newStudentParent" placeholder="Parent / Guardian Name" />
              <button class="btn" (click)="addStudent()">+ Enroll</button>
            </div>
            <table>
              <thead><tr><th>Code</th><th>Name</th><th>Grade</th><th>Parent</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                @for (s of students(); track s.code) {
                  <tr>
                    <td>{{ s.code }}</td><td><strong>{{ s.name }}</strong></td><td>{{ s.grade }}</td><td>{{ s.parent }}</td>
                    <td><span class="pill active">{{ s.status }}</span></td>
                    <td>
                      <button class="btn sm" (click)="toggleStudentStatus(s.code)">Toggle</button>
                      <button class="btn sm danger" style="margin-left:6px" (click)="deleteStudent(s.code)">Delete</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (tab() === 'tutors') {
          <div class="panel">
            <h2>Tutors &amp; Payroll (Default PHP 60/hr)</h2>
            <div class="form-row">
              <input [(ngModel)]="newTutorName" placeholder="Tutor Full Name" />
              <input [(ngModel)]="newTutorSubjects" placeholder="Subjects (e.g. Math, Science)" />
              <input type="number" [(ngModel)]="newTutorRate" placeholder="Rate/hr" style="width:100px" />
              <button class="btn" (click)="addTutor()">+ Add Tutor</button>
            </div>
            <table>
              <thead><tr><th>ID</th><th>Tutor</th><th>Subjects</th><th>Rate/hr</th><th>Hours Taught</th><th>Payable</th><th>Action</th></tr></thead>
              <tbody>
                @for (t of tutors(); track t.id) {
                  <tr>
                    <td>{{ t.id }}</td><td><strong>{{ t.name }}</strong></td><td>{{ t.subjects }}</td>
                    <td>PHP {{ t.hourlyRate }}</td><td>{{ t.hoursTaught }} hrs</td>
                    <td><strong>PHP {{ (t.hourlyRate * t.hoursTaught) | number:'1.2-2' }}</strong></td>
                    <td>
                      <button class="btn sm" (click)="logTutorHour(t.id)">+1 Hr</button>
                      <button class="btn sm danger" style="margin-left:6px" (click)="deleteTutor(t.id)">Delete</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (tab() === 'schedules') {
          <div class="panel">
            <h2>Class Schedules (Mon–Sat, 8:00 AM – 7:00 PM)</h2>
            @if (scheduleError()) {
              <div class="error-msg">{{ scheduleError() }}</div>
            }
            <div class="form-row">
              <input [(ngModel)]="newSchedStudent" placeholder="Student Name" />
              <input [(ngModel)]="newSchedTutor" placeholder="Tutor Name" />
              <input [(ngModel)]="newSchedSubject" placeholder="Subject" />
              <select [(ngModel)]="newSchedDay">
                <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                <option>Thursday</option><option>Friday</option><option>Saturday</option>
              </select>
              <input [(ngModel)]="newSchedTime" placeholder="e.g. 03:30 PM - 04:30 PM" />
              <button class="btn" (click)="addSchedule()">+ Add Schedule</button>
            </div>
            <table>
              <thead><tr><th>ID</th><th>Student</th><th>Tutor</th><th>Subject</th><th>Day</th><th>Time</th><th>Action</th></tr></thead>
              <tbody>
                @for (c of schedules(); track c.id) {
                  <tr>
                    <td>{{ c.id }}</td><td>{{ c.student }}</td><td>{{ c.tutor }}</td><td>{{ c.subject }}</td><td>{{ c.day }}</td><td>{{ c.time }}</td>
                    <td><button class="btn sm danger" (click)="deleteSchedule(c.id)">Delete</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (tab() === 'attendance') {
          <div class="panel">
            <h2>Record Attendance</h2>
            <div class="form-row">
              <input [(ngModel)]="newAttStudent" placeholder="Student Name" />
              <input [(ngModel)]="newAttTutor" placeholder="Tutor Name" />
              <select [(ngModel)]="newAttStatus">
                <option>Present</option><option>Absent</option><option>Late</option><option>Excused</option><option>Cancelled</option>
              </select>
              <button class="btn" (click)="addAttendance()">+ Record</button>
            </div>
            <table>
              <thead><tr><th>Date</th><th>Student</th><th>Tutor</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                @for (a of attendance(); track $index) {
                  <tr>
                    <td>{{ a.date }}</td><td>{{ a.student }}</td><td>{{ a.tutor }}</td>
                    <td><span class="pill" [class.present]="a.status === 'Present'" [class.absent]="a.status === 'Absent'">{{ a.status }}</span></td>
                    <td><button class="btn sm danger" (click)="deleteAttendance($index)">Delete</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (tab() === 'payments') {
          <div class="panel">
            <h2>Payments &amp; Admin Verification (PHP {{ tutorialRate() }}/hr)</h2>
            <div class="form-row">
              <input [(ngModel)]="newPayStudent" placeholder="Student Name" />
              <input type="number" [(ngModel)]="newPayAmount" placeholder="Amount (PHP)" />
              <select [(ngModel)]="newPayMethod">
                <option>GCash</option><option>Maya</option><option>Cash</option><option>Bank Transfer</option>
              </select>
              <button class="btn" (click)="addPayment()">+ Submit Proof</button>
            </div>
            <table>
              <thead><tr><th>ID</th><th>Student</th><th>Method</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                @for (p of payments(); track p.id) {
                  <tr>
                    <td>{{ p.id }}</td><td>{{ p.student }}</td><td>{{ p.method }}</td><td>PHP {{ p.amount | number:'1.2-2' }}</td>
                    <td><span class="pill" [class.paid]="p.status === 'Paid'" [class.pending]="p.status === 'Pending Verification'" [class.rejected]="p.status === 'Rejected'">{{ p.status }}</span></td>
                    <td>
                      @if (p.status === 'Pending Verification') {
                        <button class="btn sm success" (click)="verifyPayment(p.id, 'Paid')">Approve</button>
                        <button class="btn sm danger" style="margin-left:6px" (click)="verifyPayment(p.id, 'Rejected')">Reject</button>
                      }
                      <button class="btn sm danger" style="margin-left:6px" (click)="deletePayment(p.id)">Delete</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (tab() === 'finances') {
          <div class="panel">
            <h2>Financial Settings &amp; Profit Summary</h2>
            <div class="form-row">
              <label>Tutorial Rate (PHP/hr): <input type="number" [ngModel]="tutorialRate()" (ngModelChange)="tutorialRate.set($event)" style="width:100px" /></label>
              <label>Monthly Rent (PHP): <input type="number" [ngModel]="monthlyRent()" (ngModelChange)="monthlyRent.set($event)" style="width:120px" /></label>
            </div>
            <table>
              <tbody>
                <tr><td>Collected Revenue (Paid)</td><td><strong>PHP {{ collectedRevenue() | number:'1.2-2' }}</strong></td></tr>
                <tr><td>Pending Verification</td><td>PHP {{ pendingVerification() | number:'1.2-2' }}</td></tr>
                <tr><td>Tutor Compensation</td><td>- PHP {{ totalTutorComp() | number:'1.2-2' }}</td></tr>
                <tr><td>Monthly Rent</td><td>- PHP {{ monthlyRent() | number:'1.2-2' }}</td></tr>
                <tr><td><strong>Estimated Net Profit</strong></td><td><strong>PHP {{ estimatedNetProfit() | number:'1.2-2' }}</strong></td></tr>
              </tbody>
            </table>
          </div>
        }
      </main>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private http = inject(HttpClient);
  tab = signal<Tab>('overview');
  apiOffline = signal(false);
  scheduleError = signal('');

  tutorialRate = signal(150);
  monthlyRent = signal(3000);

  students = signal<StudentItem[]>([
    { code: 'STU-001', name: 'Liam Santos', grade: 'Grade 6', parent: 'Elena Santos', status: 'Active' },
    { code: 'STU-002', name: 'Chloe Reyes', grade: 'Grade 4', parent: 'Marco Reyes', status: 'Active' },
  ]);

  tutors = signal<TutorItem[]>([
    { id: 'TUT-01', name: 'Ms. Angela Rivera', subjects: 'Math, Science', hourlyRate: 60, hoursTaught: 10, status: 'Active' },
    { id: 'TUT-02', name: 'Mr. Daniel Torres', subjects: 'English, Filipino', hourlyRate: 60, hoursTaught: 8, status: 'Active' },
  ]);

  schedules = signal<ScheduleItem[]>([
    { id: 'SCH-101', student: 'Liam Santos', tutor: 'Ms. Angela Rivera', subject: 'Mathematics', day: 'Monday', time: '03:30 PM - 04:30 PM' },
  ]);

  attendance = signal<AttendanceItem[]>([
    { date: '2026-12-26', student: 'Liam Santos', tutor: 'Ms. Angela Rivera', status: 'Present' },
  ]);

  payments = signal<PaymentItem[]>([
    { id: 'PAY-001', student: 'Liam Santos', amount: 1500, method: 'GCash', status: 'Paid' },
    { id: 'PAY-002', student: 'Chloe Reyes', amount: 900, method: 'Maya', status: 'Pending Verification' },
  ]);

  collectedRevenue = computed(() => this.payments().filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0));
  pendingVerification = computed(() => this.payments().filter(p => p.status === 'Pending Verification').reduce((s, p) => s + p.amount, 0));
  totalTutorComp = computed(() => this.tutors().reduce((s, t) => s + (t.hourlyRate * t.hoursTaught), 0));
  estimatedNetProfit = computed(() => this.collectedRevenue() - this.totalTutorComp() - this.monthlyRent());

  newStudentName = ''; newStudentGrade = 'Grade 1'; newStudentParent = '';
  newTutorName = ''; newTutorSubjects = ''; newTutorRate = 60;
  newSchedStudent = ''; newSchedTutor = ''; newSchedSubject = ''; newSchedDay = 'Monday'; newSchedTime = '03:30 PM - 04:30 PM';
  newAttStudent = ''; newAttTutor = ''; newAttStatus: AttendanceItem['status'] = 'Present';
  newPayStudent = ''; newPayAmount = 150; newPayMethod: PaymentItem['method'] = 'GCash';

  private syncToBackend() {
    const payload = {
      students: this.students(),
      tutors: this.tutors(),
      schedules: this.schedules(),
      attendance: this.attendance(),
      payments: this.payments(),
      tutorialRate: this.tutorialRate(),
      monthlyRent: this.monthlyRent(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    this.http.post('https://lass-and-lad-1.onrender.com/api/v1/workspace', payload).subscribe();
  }

  constructor() {
    effect(() => {
      this.students(); this.tutors(); this.schedules(); this.attendance(); this.payments(); this.tutorialRate(); this.monthlyRent();
      if (this.initialized) {
        this.syncToBackend();
      }
    });
  }

  private initialized = false;

  ngOnInit(): void {
    this.http.get<any>('https://lass-and-lad-1.onrender.com/api/v1/workspace').subscribe({
      next: (data) => {
        this.apiOffline.set(false);
        if (data) {
          if (data.students) this.students.set(data.students);
          if (data.tutors) this.tutors.set(data.tutors);
          if (data.schedules) this.schedules.set(data.schedules);
          if (data.attendance) this.attendance.set(data.attendance);
          if (data.payments) this.payments.set(data.payments);
          if (data.tutorialRate) this.tutorialRate.set(data.tutorialRate);
          if (data.monthlyRent !== undefined) this.monthlyRent.set(data.monthlyRent);
        }
        this.initialized = true;
      },
      error: () => {
        this.apiOffline.set(true);
        this.initialized = true;
      },
    });
  }

  addStudent() {
    if (!this.newStudentName.trim()) return;
    const code = `STU-00${this.students().length + 1}`;
    this.students.update(list => [...list, { code, name: this.newStudentName, grade: this.newStudentGrade, parent: this.newStudentParent || 'Guardian', status: 'Active' }]);
    this.newStudentName = ''; this.newStudentParent = '';
  }

  addTutor() {
    if (!this.newTutorName.trim()) return;
    const id = `TUT-0${this.tutors().length + 1}`;
    this.tutors.update(list => [...list, { id, name: this.newTutorName, subjects: this.newTutorSubjects || 'General', hourlyRate: Number(this.newTutorRate) || 60, hoursTaught: 0, status: 'Active' }]);
    this.newTutorName = ''; this.newTutorSubjects = '';
  }

  logTutorHour(id: string) {
    this.tutors.update(list => list.map(t => t.id === id ? { ...t, hoursTaught: t.hoursTaught + 1 } : t));
  }

  addSchedule() {
    this.scheduleError.set('');
    if (!this.newSchedStudent.trim()) return;
    const conflict = this.schedules().some(
      s => s.tutor.toLowerCase() === (this.newSchedTutor || 'TBA').toLowerCase() && s.day === this.newSchedDay && s.time === this.newSchedTime
    );
    if (conflict) {
      this.scheduleError.set(`Conflict: ${this.newSchedTutor} already has a class on ${this.newSchedDay} at ${this.newSchedTime}.`);
      return;
    }
    const id = `SCH-10${this.schedules().length + 1}`;
    this.schedules.update(list => [...list, { id, student: this.newSchedStudent, tutor: this.newSchedTutor || 'TBA', subject: this.newSchedSubject || 'General', day: this.newSchedDay, time: this.newSchedTime }]);
    this.newSchedStudent = ''; this.newSchedTutor = ''; this.newSchedSubject = '';
  }

  addAttendance() {
    if (!this.newAttStudent.trim()) return;
    this.attendance.update(list => [{ date: new Date().toISOString().slice(0, 10), student: this.newAttStudent, tutor: this.newAttTutor || 'Tutor', status: this.newAttStatus }, ...list]);
    this.newAttStudent = ''; this.newAttTutor = '';
  }

  addPayment() {
    if (!this.newPayStudent.trim() || this.newPayAmount <= 0) return;
    const id = `PAY-00${this.payments().length + 1}`;
    this.payments.update(list => [{ id, student: this.newPayStudent, amount: Number(this.newPayAmount), method: this.newPayMethod, status: 'Pending Verification' }, ...list]);
    this.newPayStudent = '';
  }

  verifyPayment(id: string, status: 'Paid' | 'Rejected') {
    this.payments.update(list => list.map(p => p.id === id ? { ...p, status } : p));
  }

  toggleStudentStatus(code: string) {
    this.students.update(list => list.map(s => s.code === code ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s));
  }

  deleteStudent(code: string) {
    this.students.update(list => list.filter(s => s.code !== code));
  }

  deleteTutor(id: string) {
    this.tutors.update(list => list.filter(t => t.id !== id));
  }

  deleteSchedule(id: string) {
    this.schedules.update(list => list.filter(s => s.id !== id));
  }

  deleteAttendance(index: number) {
    this.attendance.update(list => list.filter((_, i) => i !== index));
  }

  deletePayment(id: string) {
    this.payments.update(list => list.filter(p => p.id !== id));
  }
}
