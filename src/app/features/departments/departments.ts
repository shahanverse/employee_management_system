import {
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';

import { Department } from './models/department.model';
import { DepartmentService } from './services/department';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments implements OnInit {
  private readonly service = inject(DepartmentService);

  readonly departments = signal<Department[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');

    this.service.getAll().subscribe({
      next: (rows) => {
        this.departments.set(rows);
        this.loading.set(false);
      },

      error: () => {
        this.error.set('Could not load departments.');
        this.loading.set(false);
      },
    });
  }
}