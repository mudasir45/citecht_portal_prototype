import { useState } from 'react';
import { dummyProjects, dummyUsers } from '../../data/dummyData';

const statusColors = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  completed: 'bg-slate-100 text-slate-700 border-slate-300',
  'on-hold': 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function ProjectsManagement() {
  const [projects] = useState(dummyProjects);

  const getEmployeeNames = (employeeIds: string[]): string => {
    return employeeIds
      .map(id => dummyUsers.find(u => u.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Projects</h2>
          <p className="text-sm text-slate-500 mt-0.5">{projects.length} total projects</p>
        </div>
        <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors">
          New Project
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg border border-slate-200 p-5 hover:border-slate-300 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-base font-semibold text-slate-900 pr-2">{project.name}</h3>
              <span className={`px-2 py-0.5 text-xs font-medium rounded border flex-shrink-0 ${statusColors[project.status]}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">{project.description}</p>
            <div className="space-y-2.5 text-sm mb-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Team</span>
                <div className="text-slate-700 mt-0.5">
                  {getEmployeeNames(project.assignedEmployeeIds)}
                </div>
              </div>
              <div className="flex gap-4">
                <div>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Started</span>
                  <div className="text-slate-700 mt-0.5">
                    {new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                {project.endDate && (
                  <div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ended</span>
                    <div className="text-slate-700 mt-0.5">
                      {new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 text-sm bg-slate-50 text-slate-700 rounded-md hover:bg-slate-100 transition-colors font-medium">
                Edit
              </button>
              <button className="flex-1 px-3 py-2 text-sm border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-colors font-medium">
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
