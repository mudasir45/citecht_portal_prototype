import { useAuth } from '../../context/AuthContext';
import { dummyProjects } from '../../data/dummyData';

const statusColors = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  completed: 'bg-slate-100 text-slate-700 border-slate-300',
  'on-hold': 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function MyProjects() {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const myProjects = dummyProjects.filter(project =>
    project.assignedEmployeeIds.includes(currentUser.id)
  );

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Active Projects</h2>
        <p className="text-sm text-slate-500 mt-0.5">{myProjects.length} projects assigned to you</p>
      </div>

      {myProjects.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-slate-600 font-medium">No projects assigned</p>
          <p className="text-sm text-slate-500 mt-1">Projects will appear here once assigned</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {myProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg border border-slate-200 p-5 hover:border-slate-300 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-base font-semibold text-slate-900 pr-2">{project.name}</h3>
                <span className={`px-2 py-0.5 text-xs font-medium rounded border flex-shrink-0 ${statusColors[project.status]}`}>
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{project.description}</p>
              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Started</span>
                  <div className="text-slate-700 mt-0.5">
                    {new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                {project.endDate && (
                  <div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed</span>
                    <div className="text-slate-700 mt-0.5">
                      {new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                )}
              </div>
              <button className="w-full px-3 py-2 text-sm bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors font-medium">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
