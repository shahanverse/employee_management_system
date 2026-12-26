import { Component, inject } from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {

  private employeeService = inject(EmployeeService);

  private router = inject(Router);

  departments = [
    'Development',
    'Design',
    'HR',
    'Marketing',
    'Finance'
  ];

  employeeForm = new FormGroup({

    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/\S/)
      ]
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    department: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    salary: new FormControl<number | null>(null, {
      validators: [
        Validators.required,
        Validators.min(1)
      ]
    }),

    isActive: new FormControl(true, {
      nonNullable: true
    })

  });

  onSubmit(): void {

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formData = this.employeeForm.getRawValue();

    if (formData.salary === null) {
      return;
    }

    this.employeeService.addEmployee({
      name: formData.name.trim(),
      email: formData.email.trim(),
      department: formData.department,
      salary: formData.salary,
      isActive: formData.isActive
    });

    this.router.navigate(['/employees']);

  }

}