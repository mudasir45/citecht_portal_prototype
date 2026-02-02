import { dummyUsers } from '../../data/dummyData';
import type { EmployeeRole } from '../../types';

const roleColors: Record<EmployeeRole, string> = {
  developer: 'bg-blue-50 text-blue-700 border-blue-200',
  designer: 'bg-purple-50 text-purple-700 border-purple-200',
  manager: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  qa: 'bg-amber-50 text-amber-700 border-amber-200',
};

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export default function EmployeesManagement() {
  const employees = dummyUsers.filter(u => u.role === 'employee');

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Team Members</h2>
          <p className="text-sm text-slate-500 mt-0.5">{employees.length} active employees</p>
        </div>
        <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors">
          Add Member
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Employee
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Contact
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-slate-600">
                        {getInitials(employee.name)}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-slate-900">{employee.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-600">{employee.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {employee.employeeRole && (
                    <span className={`px-2.5 py-1 inline-flex text-xs font-medium rounded border ${roleColors[employee.employeeRole]}`}>
                      {employee.employeeRole}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-600 hover:text-slate-900 mr-4">
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-700">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
