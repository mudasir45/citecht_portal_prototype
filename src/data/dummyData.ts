import type { Project, TimeEntry, User } from '../types';

export const dummyUsers: User[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@citecht.com',
    role: 'admin',
  },
  {
    id: '2',
    name: 'Alice Developer',
    email: 'alice@citecht.com',
    role: 'employee',
    employeeRole: 'developer',
  },
  {
    id: '3',
    name: 'Bob Designer',
    email: 'bob@citecht.com',
    role: 'employee',
    employeeRole: 'designer',
  },
  {
    id: '4',
    name: 'Carol Manager',
    email: 'carol@citecht.com',
    role: 'employee',
    employeeRole: 'manager',
  },
  {
    id: '5',
    name: 'David QA',
    email: 'david@citecht.com',
    role: 'employee',
    employeeRole: 'qa',
  },
];

export const dummyProjects: Project[] = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    description: 'Building a modern e-commerce platform with React and Node.js',
    status: 'active',
    assignedEmployeeIds: ['2', '3', '5'],
    startDate: '2026-01-15',
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Redesigning the mobile application UI/UX',
    status: 'active',
    assignedEmployeeIds: ['2', '3'],
    startDate: '2026-01-20',
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Integrating third-party APIs for payment processing',
    status: 'active',
    assignedEmployeeIds: ['2', '5'],
    startDate: '2026-01-10',
  },
  {
    id: '4',
    name: 'Legacy System Migration',
    description: 'Migrating legacy system to modern architecture',
    status: 'on-hold',
    assignedEmployeeIds: ['4'],
    startDate: '2025-12-01',
  },
  {
    id: '5',
    name: 'Dashboard Analytics',
    description: 'Building analytics dashboard for business metrics',
    status: 'completed',
    assignedEmployeeIds: ['2', '3', '4'],
    startDate: '2025-11-01',
    endDate: '2025-12-31',
  },
];

// Get current week's Monday date
const getCurrentWeekMonday = (): string => {
  const today = new Date();
  const day = today.getDay();
  const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  const monday = new Date(today.setDate(diff));
  return monday.toISOString().split('T')[0];
};

const currentWeekMonday = getCurrentWeekMonday();

export const dummyTimeEntries: TimeEntry[] = [
  // Current week entries for Alice (employee id: 2)
  {
    id: '1',
    employeeId: '2',
    projectId: '1',
    date: currentWeekMonday,
    hours: 8,
    description: 'Implemented shopping cart functionality',
  },
  {
    id: '2',
    employeeId: '2',
    projectId: '1',
    date: new Date(new Date(currentWeekMonday).getTime() + 86400000).toISOString().split('T')[0], // Tuesday
    hours: 7.5,
    description: 'Fixed checkout bugs',
  },
  {
    id: '3',
    employeeId: '2',
    projectId: '2',
    date: new Date(new Date(currentWeekMonday).getTime() + 2 * 86400000).toISOString().split('T')[0], // Wednesday
    hours: 6,
    description: 'Mobile app component development',
  },
  {
    id: '4',
    employeeId: '2',
    projectId: '3',
    date: new Date(new Date(currentWeekMonday).getTime() + 3 * 86400000).toISOString().split('T')[0], // Thursday
    hours: 8,
    description: 'Payment API integration',
  },
  {
    id: '5',
    employeeId: '2',
    projectId: '1',
    date: new Date(new Date(currentWeekMonday).getTime() + 4 * 86400000).toISOString().split('T')[0], // Friday
    hours: 7,
    description: 'Code review and testing',
  },
  // Bob's entries
  {
    id: '6',
    employeeId: '3',
    projectId: '1',
    date: currentWeekMonday,
    hours: 8,
    description: 'Designed product listing page',
  },
  {
    id: '7',
    employeeId: '3',
    projectId: '2',
    date: new Date(new Date(currentWeekMonday).getTime() + 1 * 86400000).toISOString().split('T')[0],
    hours: 7.5,
    description: 'Mobile UI mockups',
  },
  // David's entries
  {
    id: '8',
    employeeId: '5',
    projectId: '1',
    date: currentWeekMonday,
    hours: 6,
    description: 'Testing shopping cart flow',
  },
  {
    id: '9',
    employeeId: '5',
    projectId: '3',
    date: new Date(new Date(currentWeekMonday).getTime() + 2 * 86400000).toISOString().split('T')[0],
    hours: 7,
    description: 'API endpoint testing',
  },
];

// Helper function to get time entries for a specific week
export const getWeekTimeEntries = (employeeId: string, weekStart: string): TimeEntry[] => {
  const weekStartDate = new Date(weekStart);
  const weekEndDate = new Date(weekStartDate);
  weekEndDate.setDate(weekEndDate.getDate() + 6);

  return dummyTimeEntries.filter(entry => {
    if (entry.employeeId !== employeeId) return false;
    const entryDate = new Date(entry.date);
    return entryDate >= weekStartDate && entryDate <= weekEndDate;
  });
};

// Helper function to calculate total hours for a week
export const calculateWeekTotalHours = (entries: TimeEntry[]): number => {
  return entries.reduce((total, entry) => total + entry.hours, 0);
};
