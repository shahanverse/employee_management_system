import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Departments } from './departments';
import { DepartmentService } from './services/department';

it('shows the employee count', () => {
  const row = {
    id: 1,
    name: 'Development',
    description: null,
    _count: {
      employees: 1,
    },
  };

  TestBed.configureTestingModule({
    imports: [Departments],

    providers: [
      {
        provide: DepartmentService,
        useValue: {
          getAll: () => of([row]),
        },
      },
    ],
  });

  const fixture = TestBed.createComponent(Departments);

  fixture.detectChanges();

  expect(
    fixture.nativeElement.querySelector('td:last-child')
      .textContent,
  ).toBe('1');
});