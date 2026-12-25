import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FinancialSummary } from '../../shared/models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .dashboard { max-width: 1100px; margin: 32px auto; padding: 0 20px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .badge { padding: 6px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 600; background: #fef3c7; color: #b45309; }
    .badge.live { background: #dcfce7; color: #15803d; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; display: flex; flex-direction: column; gap: 8px; }
    .card span { color: #64748b; font-size: 0.85rem; font-weight: 500; }
    .card strong { font-size: 1.5rem; color: #0f172a; }
    .notice { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; padding: 14px 18px; border-radius: 10px; margin-bottom: 20px; font-size: 0.9rem; }
  `],
  template: `
    <div class="dashboard">
      <div class="header">
        <h1>Lass &amp; Lad Tutorial Center Dashboard</h1>
        <span class="badge" [class.live]="!apiOffline()">
          {{ apiOffline() ? 'Backend Offline (Render)' : 'Connected to Laravel API' }}
        </span>
      </div>

      @if (apiOffline()) {
        <div class="notice">
          Unable to reach <code>https://lass-and-lad-1.onrender.com</code>. If Render is waking up from sleep, wait 30 seconds and refresh.
        </div>
      }

      @if (summary()) {
        <div class="kpi-grid">
          <div class="card">
            <span>Collected Revenue</span>
            <strong>PHP {{ summary()!.collected_revenue | number:'1.2-2' }}</strong>
          </div>
          <div class="card">
            <span>Pending Verification</span>
            <strong>PHP {{ summary()!.pending_verification | number:'1.2-2' }}</strong>
          </div>
          <div class="card">
            <span>Tutor Compensation</span>
            <strong>PHP {{ summary()!.tutor_compensation | number:'1.2-2' }}</strong>
          </div>
          <div class="card">
            <span>Estimated Net Profit</span>
            <strong>PHP {{ summary()!.estimated_net_profit | number:'1.2-2' }}</strong>
          </div>
        </div>
      }
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private http = inject(HttpClient);
  summary = signal<FinancialSummary | null>(null);
  apiOffline = signal(false);

  ngOnInit(): void {
    this.http
      .get<{ status: string }>('https://lass-and-lad-1.onrender.com/api/v1/health')
      .subscribe({
        next: () => {
          this.apiOffline.set(false);
          this.summary.set({
            collected_revenue: 0,
            pending_verification: 0,
            tutor_compensation: 0,
            operating_expenses: 0,
            monthly_rent: 3000,
            gross_profit: 0,
            estimated_net_profit: -3000,
          });
        },
        error: () => {
          this.apiOffline.set(true);
        },
      });
  }
}
