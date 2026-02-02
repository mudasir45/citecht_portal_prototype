import { useState } from 'react';
import { calculateWeekTotalHours, dummyProjects, dummyTimeEntries, dummyUsers } from '../../data/dummyData';
import type { TimeEntry } from '../../types';

// Get current week's Monday date
const getCurrentWeekMonday = (): string => {
  const today = new Date();
  const day = today.getDay();
  const diff = today.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(today.setDate(diff));
  return monday.toISOString().split('T')[0];
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export default function TimesheetsManagement() {
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekMonday());
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  const employees = dummyUsers.filter(u => u.role === 'employee');

  // Get all unique weeks from time entries
  const allWeeks = Array.from(
    new Set(
      dummyTimeEntries.map(entry => {
        const date = new Date(entry.date);
        const day = date.getDay();
        const diff = date.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(date.setDate(diff));
        return monday.toISOString().split('T')[0];
      })
    )
  ).sort().reverse();

  // Filter entries based on selected employee and week
  let filteredEntries: TimeEntry[] = dummyTimeEntries.filter(entry => {
    const entryDate = new Date(entry.date);
    const day = entryDate.getDay();
    const diff = entryDate.getDate() - day + (day === 0 ? -6 : 1);
    const entryWeekMonday = new Date(entryDate.setDate(diff)).toISOString().split('T')[0];

    const weekMatch = entryWeekMonday === selectedWeek;
    const employeeMatch = selectedEmployee === 'all' || entry.employeeId === selectedEmployee;

    return weekMatch && employeeMatch;
  });

  // Group by employee
  const groupedByEmployee = filteredEntries.reduce((acc, entry) => {
    if (!acc[entry.employeeId]) {
      acc[entry.employeeId] = [];
    }
    acc[entry.employeeId].push(entry);
    return acc;
  }, {} as Record<string, TimeEntry[]>);

  const getEmployeeName = (id: string) => dummyUsers.find(u => u.id === id)?.name || 'Unknown';
  const getProjectName = (id: string) => dummyProjects.find(p => p.id === id)?.name || 'Unknown';

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Timesheet Reports</h2>
        <p className="text-sm text-slate-500 mt-0.5">View and manage employee time tracking</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Week Period
            </label>
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
            >
              {allWeeks.map(week => (
                <option key={week} value={week}>
                  Week of {formatDate(week)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Employee
            </label>
            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
            >
              <option value="all">All Employees</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Timesheet Entries */}
      <div className="space-y-5">
        {selectedEmployee === 'all' ? (
          // Show grouped by employee
          Object.entries(groupedByEmployee).map(([employeeId, entries]) => {
            const totalHours = calculateWeekTotalHours(entries);
            return (
              <div key={employeeId} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="text-base font-semibold text-slate-900">
                    {getEmployeeName(employeeId)}
                  </h3>
                  <span className="text-sm font-medium text-slate-600">
                    <span className="text-slate-900">{totalHours.toFixed(1)}</span> hours
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                        <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Project</th>
                        <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Hours</th>
                        <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Description</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {entries.map(entry => (
                        <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 whitespace-nowrap text-sm text-slate-900">
                            {formatDate(entry.date)}
                          </td>
                          <td className="px-5 py-3 whitespace-nowrap text-sm text-slate-600">
                            {getProjectName(entry.projectId)}
                          </td>
                          <td className="px-5 py-3 whitespace-nowrap text-sm font-medium text-slate-900">
                            {entry.hours}
                          </td>
                          <td className="px-5 py-3 text-sm text-slate-600">
                            {entry.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })
        ) : (
          // Show single employee's timesheet
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-base font-semibold text-slate-900">
                {getEmployeeName(selectedEmployee)}
              </h3>
              <span className="text-sm font-medium text-slate-600">
                <span className="text-slate-900">{calculateWeekTotalHours(filteredEntries).toFixed(1)}</span> hours
              </span>
            </div>
            {filteredEntries.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Project</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Hours</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Description</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {filteredEntries.map(entry => (
                      <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 whitespace-nowrap text-sm text-slate-900">
                          {formatDate(entry.date)}
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap text-sm text-slate-600">
                          {getProjectName(entry.projectId)}
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap text-sm font-medium text-slate-900">
                          {entry.hours}
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600">
                          {entry.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-12 text-center">
                <p className="text-slate-500">No timesheet entries for this week</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
