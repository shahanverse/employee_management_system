import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { EmployeeService } from './employee';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(EmployeeService);
  });

  it('sends a numeric departmentId without a display name', () => {
    const http = TestBed.inject(HttpTestingController);
    const data = {
      name: 'Asha',
      email: 'asha@example.com',
      salary: 30000,
      isActive: true,
      departmentId: 2,
    };
    service.addEmployee(data).subscribe();
    const req = http.expectOne((r) => r.url.endsWith('/employees'));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(data);
    req.flush({ ...data, id: 9, department: 'HR' });
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});