import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  id: number;
  name: string;
  path: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  appName = 'WorkSpace';

  menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Dashboard',
      path: '/dashboard'
    },
    {
      id: 2,
      name: 'Employees',
      path: '/employees'
    },
    {
      id: 3,
      name: 'Departments',
      path: '/departments'
    }
  ];

}