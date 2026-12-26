import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { EmployeeService } from './services/employee';

@Component({
  selector: 'app-employees',
  imports: [CurrencyPipe],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees {

  private employeeService = inject(EmployeeService);

  employees = this.employeeService.employees;

  deleteEmployee(id: number): void {
    this.employeeService.deleteEmployee(id);
  }

}