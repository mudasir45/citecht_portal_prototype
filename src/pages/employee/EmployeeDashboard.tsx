import { useState } from 'react';
import Layout from '../../components/Layout';
import MyProjects from '../../components/employee/MyProjects';
import MyTimesheet from '../../components/employee/MyTimesheet';

type Tab = 'projects' | 'timesheet';

export default function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('projects');

  const tabs = [
    { id: 'projects' as Tab, label: 'Projects' },
    { id: 'timesheet' as Tab, label: 'Timesheet' },
  ];

  return (
    <Layout title="Workspace">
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
        {activeTab === 'projects' && <MyProjects />}
        {activeTab === 'timesheet' && <MyTimesheet />}
      </div>
    </Layout>
  );
}
