export interface Employee {
  id: number;
  name: string;
  email: string;
  departmentId: number;
  department: string;
  salary: number;
  isActive: boolean;
}

// The database generates id. The API looks up the department name.
export type EmployeeInput = Omit<Employee, 'id' | 'department'>;