import { useQuery } from '@tanstack/react-query';
import {
  BookOpen,
  Calendar,
  DollarSign,
  LayoutDashboard,
  RefreshCw,
  Search,
  Users,
} from 'lucide-react';
import { fetchTutorialCenterData } from './services/googleSheets';
import { useAppStore } from './store/useAppStore';
import type { TabType } from './types';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function App() {
  const {
    activeTab,
    searchQuery,
    statusFilter,
    autoRefresh,
    setActiveTab,
    setSearchQuery,
    setStatusFilter,
    toggleAutoRefresh,
  } = useAppStore();

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['tutorial-center-data'],
    queryFn: fetchTutorialCenterData,
    refetchInterval: autoRefresh ? 60_000 : false,
  });

  const students = data?.students ?? [];
  const schedules = data?.schedules ?? [];
  const finance = data?.finance ?? [];

  const activeStudentsCount = students.filter((s) => s.status === 'Active').length;
  const totalCollected = finance
    .filter((f) => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);
  const pendingAmount = finance
    .filter((f) => f.status !== 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const query = searchQuery.trim().toLowerCase();

  const filteredStudents = students.filter((s) => {
    const matchesQuery =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.program.toLowerCase().includes(query) ||
      s.guardianName.toLowerCase().includes(query) ||
      s.id.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const filteredSchedules = schedules.filter((c) => {
    return (
      !query ||
      c.subject.toLowerCase().includes(query) ||
      c.tutor.toLowerCase().includes(query) ||
      c.day.toLowerCase().includes(query) ||
      c.room.toLowerCase().includes(query)
    );
  });

  const filteredFinance = finance.filter((f) => {
    const matchesQuery =
      !query ||
      f.studentName.toLowerCase().includes(query) ||
      f.description.toLowerCase().includes(query) ||
      f.id.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const tabs: { id: TabType; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'students', label: 'Student Enrollment', icon: Users },
    { id: 'schedules', label: 'Class Scheduling', icon: Calendar },
    { id: 'finance', label: 'Financial Tracking', icon: DollarSign },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <h1>Lass &amp; Lad Tutorial Center</h1>
          <p>Management System &bull; Google Sheets Live Sync</p>
        </div>

        <div className="topbar-actions">
          <span className={`pill ${data?.isDemoMode ? 'demo' : 'live'}`}>
            {data?.isDemoMode ? 'Demo Mode (Sample Data)' : 'Live Google Sheets'}
          </span>
          {data?.lastSynced && <span className="pill">Synced: {data.lastSynced}</span>}
          <button type="button" className="btn" onClick={toggleAutoRefresh}>
            Auto-Refresh (60s): {autoRefresh ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="btn primary"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            <RefreshCw size={15} />
            {isFetching ? 'Syncing...' : 'Refresh'}
          </button>
        </div>
      </header>

      {isError && (
        <div className="error-banner">
          Failed to load Google Sheets data:{' '}
          {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      )}

      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span>Total Students</span>
            <Users size={18} />
          </div>
          <div className="kpi-value">{students.length}</div>
          <div className="kpi-sub">{activeStudentsCount} active enrollees</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span>Active Classes</span>
            <BookOpen size={18} />
          </div>
          <div className="kpi-value">{schedules.length}</div>
          <div className="kpi-sub">
            {schedules.reduce((sum, c) => sum + c.enrolledCount, 0)} total class seats
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span>Collected Revenue</span>
            <DollarSign size={18} />
          </div>
          <div className="kpi-value">{formatCurrency(totalCollected)}</div>
          <div className="kpi-sub">Paid tuition &amp; fees</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span>Pending / Overdue</span>
            <Calendar size={18} />
          </div>
          <div className="kpi-value">{formatCurrency(pendingAmount)}</div>
          <div className="kpi-sub">Awaiting settlement</div>
        </div>
      </section>

      <nav className="tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {activeTab !== 'overview' && (
        <div className="toolbar">
          <div className="search-box">
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {activeTab === 'students' && (
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Inactive">Inactive</option>
            </select>
          )}

          {activeTab === 'finance' && (
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="card">
          <div className="empty-state">Loading tutorial center records...</div>
        </div>
      ) : (
        <>
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="card">
                <div className="card-header">
                  <h2>Recent Enrollments</h2>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Program</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.slice(0, 5).map((s) => (
                        <tr key={s.id}>
                          <td>
                            <strong>{s.name}</strong>
                            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                              {s.gradeLevel}
                            </div>
                          </td>
                          <td>{s.program}</td>
                          <td>
                            <span className={`badge ${s.status.toLowerCase()}`}>{s.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h2>Recent Financial Transactions</h2>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {finance.slice(0, 5).map((f) => (
                        <tr key={f.id}>
                          <td>
                            <strong>{f.studentName}</strong>
                            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                              {f.description}
                            </div>
                          </td>
                          <td>{formatCurrency(f.amount)}</td>
                          <td>
                            <span className={`badge ${f.status.toLowerCase()}`}>{f.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Student Name</th>
                      <th>Grade</th>
                      <th>Program</th>
                      <th>Guardian</th>
                      <th>Contact</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-state">
                          No matching student records found.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr key={s.id}>
                          <td>{s.id}</td>
                          <td>
                            <strong>{s.name}</strong>
                          </td>
                          <td>{s.gradeLevel}</td>
                          <td>{s.program}</td>
                          <td>{s.guardianName}</td>
                          <td>{s.contact}</td>
                          <td>
                            <span className={`badge ${s.status.toLowerCase()}`}>{s.status}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'schedules' && (
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Class ID</th>
                      <th>Subject / Program</th>
                      <th>Tutor</th>
                      <th>Schedule</th>
                      <th>Time</th>
                      <th>Room</th>
                      <th>Enrolled</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSchedules.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-state">
                          No matching class schedules found.
                        </td>
                      </tr>
                    ) : (
                      filteredSchedules.map((c) => (
                        <tr key={c.id}>
                          <td>{c.id}</td>
                          <td>
                            <strong>{c.subject}</strong>
                          </td>
                          <td>{c.tutor}</td>
                          <td>{c.day}</td>
                          <td>{c.timeSlot}</td>
                          <td>{c.room}</td>
                          <td>{c.enrolledCount}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Invoice</th>
                      <th>Date</th>
                      <th>Student</th>
                      <th>Description</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFinance.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-state">
                          No matching financial records found.
                        </td>
                      </tr>
                    ) : (
                      filteredFinance.map((f) => (
                        <tr key={f.id}>
                          <td>{f.id}</td>
                          <td>{f.date}</td>
                          <td>
                            <strong>{f.studentName}</strong>
                          </td>
                          <td>{f.description}</td>
                          <td>{f.type}</td>
                          <td>{formatCurrency(f.amount)}</td>
                          <td>
                            <span className={`badge ${f.status.toLowerCase()}`}>{f.status}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
