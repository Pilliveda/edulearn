import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-detail.html',
  styleUrls: ['./course-detail.css']
})
export class CourseDetail {
  @Input() course: any;
  @Output() courseChange = new EventEmitter<any>();

  // Called when Update button is clicked
  updateCourse() {
    this.courseChange.emit(this.course);
    alert('Course details updated successfully!');
  }
}
