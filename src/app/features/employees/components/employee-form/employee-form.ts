import { DestroyRef, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin, of } from 'rxjs';
import { DepartmentService } from '../../../departments/services/department';
import { Department } from '../../../departments/models/department.model';
import { Component, inject, OnInit } from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  private employeeService = inject(EmployeeService);

  private router = inject(Router);

  private route = inject(ActivatedRoute);

  employeeId: number | null = null;

  isEditMode = false;

  private readonly departmentService = inject(DepartmentService);
  private readonly destroyRef = inject(DestroyRef);
  departments = signal<Department[]>([]);
  loading = signal(true);
  saving = signal(false);
  loadError = signal('');
  saveError = signal('');

  employeeForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/\S/),
      ],
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    departmentId: new FormControl<number | null>(null, {
      validators: [Validators.required],
    }),

    salary: new FormControl<number | null>(null, {
      validators: [
        Validators.required,
        Validators.min(1),
        Validators.max(2147483647),
        Validators.pattern(/^[0-9]+$/),
      ],
    }),

    isActive: new FormControl(true, {
      nonNullable: true,
    }),
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.employeeId = id === null ? null : Number(id);
    this.isEditMode = this.employeeId !== null;
    this.load();
  }

  load() {
    this.loading.set(true);
    this.loadError.set('');
    forkJoin({
      departments: this.departmentService.getAll(),
      employee:
        this.employeeId === null
          ? of(null)
          : this.employeeService.getEmployeeById(this.employeeId),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ departments, employee }) => {
          this.departments.set(departments);
          if (employee) this.employeeForm.patchValue(employee);
          this.loading.set(false);
        },
        error: (err) => {
          this.loadError.set(
            err.status === 404
              ? 'Employee not found.'
              : 'Unable to load the form.',
          );
          this.loading.set(false);
        },
      });
  }

  onSubmit() {
    if (this.saving() || this.loading() || this.loadError()) return;
    const { name, email, salary, departmentId, isActive } =
      this.employeeForm.getRawValue();
    this.employeeForm.controls.name.setValue(name.trim());
    this.employeeForm.controls.email.setValue(email.trim());
    if (this.employeeForm.invalid || salary === null || departmentId === null) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const data = {
      name: name.trim(),
      email: email.trim(),
      departmentId,
      salary,
      isActive,
    };
    const request =
      this.employeeId === null
        ? this.employeeService.addEmployee(data)
        : this.employeeService.updateEmployee(this.employeeId, data);

    this.saving.set(true);
    this.saveError.set('');
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => void this.router.navigate(['/employees']),
      error: (err) => {
        this.saving.set(false);
        const message = err.error?.message;
        this.saveError.set(
          Array.isArray(message)
            ? message.join(' ')
            : typeof message === 'string'
              ? message
              : 'Save failed. Check the API and try again.',
        );
      },
    });
  }
}