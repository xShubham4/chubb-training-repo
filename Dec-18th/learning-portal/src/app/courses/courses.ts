import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-courses',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses {}