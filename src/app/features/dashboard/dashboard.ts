import { Component, computed, inject } from '@angular/core';

import { EmployeeService } from '../employees/services/employee';

import { StatCard } from '../../shared/components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  imports: [StatCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  private employeeService = inject(EmployeeService);

  employees = this.employeeService.employees;

  totalEmployees = computed(() => {
    return this.employees().length;
  });

  activeEmployees = computed(() => {
    return this.employees().filter(
      employee => employee.isActive
    ).length;
  });

  inactiveEmployees = computed(() => {
    return this.employees().filter(
      employee => !employee.isActive
    ).length;
  });

  totalDepartments = computed(() => {
    return new Set(
      this.employees().map(employee => employee.department)
    ).size;
  });

  totalSalary = computed(() => {
    return this.employees().reduce(
      (total, employee) => total + employee.salary,
      0
    );
  });

  addEmployee(): void {

    this.employeeService.addEmployee({
      name: 'New Employee',
      email: 'new@example.com',
      department: 'Development',
      salary: 25000,
      isActive: true
    });

  }
}