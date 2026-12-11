import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student,SubjectName } from './student/student';

@Component({
  imports: [RouterOutlet, Student],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'Shubham Kumar'
  maxMarks=100;
  passPercentage=40;
  
  marks={
    mathematics:75,
    science:80,
    english:80
  }
  totalMarks(){
    return this.marks.mathematics + this.marks.science + this.marks.english;
  }
  percentage() {
    return (this.totalMarks() / (this.maxMarks*3)) * 100;
  }
  result(){
    return this.percentage() >= this.passPercentage ? 'Pass' : 'Fail';
  }
  onMarksChanged(event: { subject: SubjectName; change: number }) {
      const updatedMarks = this.marks[event.subject] + event.change;
      this.marks[event.subject] = Math.min(
        this.maxMarks,
        Math.max(0, updatedMarks)
      );
    }

  onMarksReset() {
      this.marks = {
        mathematics: 75,
        science: 80,
        english: 85,
      };
    }
}
