import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CourseData } from '../course-data';

@Component({
  selector: 'app-course-list',
  imports: [DecimalPipe],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {
  private route = inject(ActivatedRoute);
  private courseData = inject(CourseData);

  category = toSignal(
    this.route.queryParamMap.pipe(map(params => params.get('category'))),
    { initialValue: null }
  );

  visibleCourses = computed(() =>
    this.courseData.getCourses(this.category() ?? undefined)
  );

  selectedCategory = computed(() => {
    const category = this.category();
    if (!category) {
      return 'All';
    }
    const firstMatch = this.visibleCourses()[0];
    return firstMatch ? firstMatch.category : category;
  });
}