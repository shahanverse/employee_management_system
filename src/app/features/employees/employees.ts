import { Employee } from './models/employee.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { Component, inject, signal, computed } from '@angular/core';

import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from './services/employee';

@Component({
  selector: 'app-employees',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees {
  private employeeService = inject(EmployeeService);

  private readonly destroyRef = inject(DestroyRef);
  employees = signal<Employee[]>([]);
  loading = signal(true);
  error = signal('');
  deleting = signal(false);

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.employeeService
      .getAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rows) => {
          this.employees.set(rows);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Could not load employees.');
          this.loading.set(false);
        },
      });
  }

  searchTerm = signal('');

  filteredEmployees = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();

    return this.employees().filter(
      (employee) =>
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.department.toLowerCase().includes(search),
    );
  });

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  deleteEmployee(id: number) {
    if (
      this.deleting() ||
      !confirm('Are you sure you want to delete this employee?')
    )
      return;
    this.deleting.set(true);
    this.employeeService
      .deleteEmployee(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.employees.update((rows) => rows.filter((row) => row.id !== id));
          this.deleting.set(false);
        },
        error: () => {
          this.error.set(
            'Could not delete the employee. Reload to check the latest list.',
          );
          this.deleting.set(false);
        },
      });
  }
}