import { Service } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  category: string;
  durationHours: number;
  fee: number;
}

@Service()
export class CourseData {
  private courses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', durationHours: 40, fee: 5000 },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', durationHours: 24, fee: 4000 },
    { id: 103, name: 'Python Programming', category: 'Development', durationHours: 30, fee: 3500 },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', durationHours: 25, fee: 4500 },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', durationHours: 20, fee: 3000 },
    { id: 106, name: 'MongoDB', category: 'Database', durationHours: 15, fee: 2500 }
  ];

  getCourses(category?: string): Course[] {
    if (!category) {
      return this.courses;
    }
    return this.courses.filter(
      course => course.category.toLowerCase() === category.toLowerCase()
    );
  }
}