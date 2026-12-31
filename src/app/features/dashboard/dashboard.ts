import { signal, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { DepartmentService } from '../departments/services/department';
import { Employee } from '../employees/models/employee.model';
import { Component, computed, inject } from '@angular/core';

import { RouterLink } from '@angular/router';

import { EmployeeService } from '../employees/services/employee';

import { StatCard } from '../../shared/components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  imports: [StatCard, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private employeeService = inject(EmployeeService);

  private readonly departmentService = inject(DepartmentService);
  private readonly destroyRef = inject(DestroyRef);
  employees = signal<Employee[]>([]);
  totalDepartments = signal(0);
  loading = signal(true);
  error = signal(false);

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(false);
    forkJoin({
      employees: this.employeeService.getAll(),
      departments: this.departmentService.getAll(),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ employees, departments }) => {
          this.employees.set(employees);
          this.totalDepartments.set(departments.length);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        },
      });
  }

  totalEmployees = computed(() => this.employees().length);

  activeEmployees = computed(
    () => this.employees().filter((employee) => employee.isActive).length,
  );

  inactiveEmployees = computed(
    () => this.employees().filter((employee) => !employee.isActive).length,
  );

  totalSalary = computed(() =>
    this.employees().reduce((total, employee) => total + employee.salary, 0),
  );
}