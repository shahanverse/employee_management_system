import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';
import { Employees } from './features/employees/employees';
import { Departments } from './features/departments/departments';
import { EmployeeForm } from './features/employees/components/employee-form/employee-form';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'employees/add',
    component: EmployeeForm
  },

  {
    path: 'employees/edit/:id',
    component: EmployeeForm
  },

  {
    path: 'employees',
    component: Employees
  },

  {
    path: 'departments',
    component: Departments
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];