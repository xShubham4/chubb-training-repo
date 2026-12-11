import { Component,input,output } from '@angular/core';

export type SubjectName = 'mathematics' | 'science' | 'english';
@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  mathematics=input<number>();
  science=input<number>();
  english=input<number>();

  marksChanged=output<{ subject: SubjectName; change: number }>();
  marksReset=output<void>();

  changeMarks(subject: SubjectName, change: number) {
    this.marksChanged.emit({ subject, change });
  }
  resetMarks() {
    this.marksReset.emit();
  }
}
