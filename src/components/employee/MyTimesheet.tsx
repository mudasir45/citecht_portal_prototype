import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { calculateWeekTotalHours, dummyProjects, dummyTimeEntries, getWeekTimeEntries } from '../../data/dummyData';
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

const getWeekDates = (weekStart: string): string[] => {
  const dates: string[] = [];
  const start = new Date(weekStart);
  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
};

export default function MyTimesheet() {
  const { currentUser } = useAuth();
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekMonday());
  const [entries, setEntries] = useState<TimeEntry[]>(() =>
    getWeekTimeEntries(currentUser?.id || '', selectedWeek)
  );

  if (!currentUser) return null;

  // Get projects assigned to current employee
  const myProjects = dummyProjects.filter(project =>
    project.assignedEmployeeIds.includes(currentUser.id)
  );

  const weekDates = getWeekDates(selectedWeek);
  const totalHours = calculateWeekTotalHours(entries);

  // Get all unique weeks from time entries for this employee
  const allWeeks = Array.from(
    new Set(
      dummyTimeEntries
        .filter(e => e.employeeId === currentUser.id)
        .map(entry => {
          const date = new Date(entry.date);
          const day = date.getDay();
          const diff = date.getDate() - day + (day === 0 ? -6 : 1);
          const monday = new Date(date.setDate(diff));
          return monday.toISOString().split('T')[0];
        })
    )
  ).sort().reverse();

  // Add current week if not in list
  if (!allWeeks.includes(getCurrentWeekMonday())) {
    allWeeks.unshift(getCurrentWeekMonday());
  }

  const handleWeekChange = (weekStart: string) => {
    setSelectedWeek(weekStart);
    setEntries(getWeekTimeEntries(currentUser.id, weekStart));
  };

  const handleAddEntry = (date: string) => {
    if (myProjects.length === 0) {
      alert('No projects assigned to you. Please contact your administrator.');
      return;
    }
    const newEntry: TimeEntry = {
      id: `new-${Date.now()}`,
      employeeId: currentUser.id,
      projectId: myProjects[0]?.id || '',
      date,
      hours: 0,
      description: '',
    };
    setEntries([...entries, newEntry]);
  };

  const handleUpdateEntry = (id: string, field: keyof TimeEntry, value: string | number) => {
    setEntries(entries.map(entry =>
      entry.id === id ? { ...entry, [field]: value } : entry
    ));
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const getEntryForDate = (date: string) => entries.find(e => e.date === date);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Weekly Timesheet</h2>
        <p className="text-sm text-slate-500 mt-0.5">Log your hours for the selected week</p>
      </div>

      {/* Week Selector */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Week Period
            </label>
            <select
              value={selectedWeek}
              onChange={(e) => handleWeekChange(e.target.value)}
              className="px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
            >
              {allWeeks.map(week => (
                <option key={week} value={week}>
                  Week of {formatDate(week)}
                </option>
              ))}
            </select>
          </div>
          <div className="text-right">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Total Hours</div>
            <div className="text-3xl font-bold text-slate-900">{totalHours.toFixed(1)}</div>
          </div>
        </div>
      </div>

      {/* Timesheet Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Hours
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {weekDates.map((date) => {
                const entry = getEntryForDate(date);
                return (
                  <tr key={date} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                      {formatDate(date)}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      {entry ? (
                        <select
                          value={entry.projectId}
                          onChange={(e) => handleUpdateEntry(entry.id, 'projectId', e.target.value)}
                          className="text-sm border border-slate-300 rounded-md px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                        >
                          {myProjects.map(project => (
                            <option key={project.id} value={project.id}>
                              {project.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-sm text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      {entry ? (
                        <input
                          type="number"
                          min="0"
                          max="24"
                          step="0.5"
                          value={entry.hours}
                          onChange={(e) => handleUpdateEntry(entry.id, 'hours', parseFloat(e.target.value) || 0)}
                          className="w-20 text-sm border border-slate-300 rounded-md px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                        />
                      ) : (
                        <span className="text-sm text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {entry ? (
                        <input
                          type="text"
                          value={entry.description}
                          onChange={(e) => handleUpdateEntry(entry.id, 'description', e.target.value)}
                          placeholder="What did you work on?"
                          className="w-full text-sm border border-slate-300 rounded-md px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                        />
                      ) : (
                        <span className="text-sm text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-sm font-medium">
                      {entry ? (
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAddEntry(date)}
                          className="text-slate-900 hover:text-slate-700 transition-colors font-medium"
                        >
                          Add
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <button className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors">
          Save Timesheet
        </button>
      </div>
    </div>
  );
}
