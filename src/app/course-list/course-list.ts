import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for ngModel (two-way binding)
import { CourseDetail } from '../course-detail/course-detail';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseDetail],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseList {

  // Initial list of courses
  courses = [
    { id: 1, title: 'Angular Basics', description: 'Learn the basics of Angular' },
    { id: 2, title: 'Advanced Angular', description: 'Deep dive into Angular features' },
    { id: 3, title: 'TypeScript Essentials', description: 'Learn TypeScript for Angular' }
  ];

  // Holds the currently selected course for detail view
  selectedCourse: any = null;

  // Fields bound to the form for adding a new course
  newTitle = '';
  newDescription = '';

  // Event binding: triggered when "View Details" button is clicked
  selectCourse(course: any) {
    // Create a copy of the selected course so edits do not directly modify the list
    this.selectedCourse = { ...course };
  }

  // Method to add a new course/book to the list
  addCourse() {
    // Validation: Check if both title and description are entered
    if (!this.newTitle.trim() || !this.newDescription.trim()) {
      alert('Please enter both title and description.');
      return;
    }

    // Create a new course object with a unique ID
    const newId = this.courses.length + 1;
    this.courses.push({
      id: newId,
      title: this.newTitle,
      description: this.newDescription
    });

    // Clear the form fields after adding
    this.newTitle = '';
    this.newDescription = '';
  }

  // Method to delete a course by ID
deleteCourse(id: number) {
  this.courses = this.courses.filter(course => course.id !== id);
  
  // If the deleted course is the one currently selected, clear detail view
  if (this.selectedCourse && this.selectedCourse.id === id) {
    this.selectedCourse = null;
  }
}

}
