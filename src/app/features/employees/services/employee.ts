import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employeeData = signal<Employee[]>([
    {
      id: 1,
      name: 'Shahan',
      email: 'shahan@example.com',
      department: 'Development',
      salary: 25000,
      isActive: true
    },
    {
      id: 2,
      name: 'Rahul',
      email: 'rahul@example.com',
      department: 'HR',
      salary: 30000,
      isActive: true
    },
    {
      id: 3,
      name: 'Anjali',
      email: 'anjali@example.com',
      department: 'Design',
      salary: 35000,
      isActive: false
    },
    {
      id: 4,
      name: 'Arjun',
      email: 'arjun@example.com',
      department: 'Development',
      salary: 40000,
      isActive: true
    },
    {
      id: 5,
      name: 'Fathima',
      email: 'fathima@example.com',
      department: 'HR',
      salary: 28000,
      isActive: true
    }
  ]);

  readonly employees = this.employeeData.asReadonly();

  private nextId = 6;

  addEmployee(employee: Omit<Employee, 'id'>): void {

    const newEmployee: Employee = {
      ...employee,
      id: this.nextId++
    };

    this.employeeData.update(employees => [
      ...employees,
      newEmployee
    ]);
  }

  deleteEmployee(id: number): void {

    this.employeeData.update(employees =>
      employees.filter(employee => employee.id !== id)
    );

  }

  getEmployeeById(id: number): Employee | undefined {

    return this.employeeData().find(
      employee => employee.id === id
    );

  }
}