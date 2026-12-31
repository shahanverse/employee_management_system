export interface Department {
  id: number;
  name: string;
  description: string | null;

  _count: {
    employees: number;
  };
}