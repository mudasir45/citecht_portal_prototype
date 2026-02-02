export type UserRole = 'admin' | 'employee';

export type EmployeeRole = 'developer' | 'designer' | 'manager' | 'qa';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  employeeRole?: EmployeeRole;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  assignedEmployeeIds: string[];
  startDate: string;
  endDate?: string;
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  projectId: string;
  date: string;
  hours: number;
  description: string;
}

export interface WeekTimeSheet {
  weekStart: string; // ISO date string for Monday
  entries: TimeEntry[];
  totalHours: number;
}
