import { useState } from 'react';
import Layout from '../../components/Layout';
import EmployeesManagement from '../../components/admin/EmployeesManagement';
import ProjectsManagement from '../../components/admin/ProjectsManagement';
import TimesheetsManagement from '../../components/admin/TimesheetsManagement';

type Tab = 'employees' | 'projects' | 'timesheets';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('employees');

  const tabs = [
    { id: 'employees' as Tab, label: 'Employees' },
    { id: 'projects' as Tab, label: 'Projects' },
    { id: 'timesheets' as Tab, label: 'Timesheets' },
  ];

  return (
    <Layout title="Dashboard">
      {/* Tabs */}
      <div className="mb-8 border-b border-slate-200">
        <nav className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'employees' && <EmployeesManagement />}
        {activeTab === 'projects' && <ProjectsManagement />}
        {activeTab === 'timesheets' && <TimesheetsManagement />}
      </div>
    </Layout>
  );
}
