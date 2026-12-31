import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Employee, EmployeeInput } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/employees`;

  getAll() {
    return this.http.get<Employee[]>(this.url);
  }

  getEmployeeById(id: number) {
    return this.http.get<Employee>(`${this.url}/${id}`);
  }

  addEmployee(data: EmployeeInput) {
    return this.http.post<Employee>(this.url, data);
  }

  updateEmployee(id: number, data: Partial<EmployeeInput>) {
    return this.http.patch<Employee>(`${this.url}/${id}`, data);
  }

  deleteEmployee(id: number) {
    return this.http.delete<Employee>(`${this.url}/${id}`);
  }
}