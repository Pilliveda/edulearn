# EduLearn Course Management SPA

<!-- Introduction section explaining purpose of project -->
This is a Single Page Application (SPA) built with Angular that allows a content manager to:
- View a list of courses
- View and edit course details dynamically without refreshing the page
- Add new courses/books
- Delete existing courses

This project fulfills the requirements for the Day 19 Angular case study.

---

## Where and How Data Binding is Used

Below are the three types of Angular data binding used in this project, with the actual HTML code from the project.

### 1. **Property Binding**
**Where:** In `course-list.html`  
**Code Example:**
```html
<app-course-detail [course]="selectedCourse"></app-course-detail>


Explanation: Passes the selectedCourse object from CourseList component to CourseDetail component so the details can be displayed.

2. Event Binding
Where: In course-list.html
Code Example:

html
Copy code
<button (click)="selectCourse(course)">View Details</button>
Explanation: The (click) event triggers the selectCourse() method in CourseList when the user clicks the button.
This updates the selected course and passes it to the detail view.

3. Two-Way Binding
Where: In course-detail.html
Code Example:

html
Copy code
<input [(ngModel)]="course.title">
<textarea [(ngModel)]="course.description"></textarea>
Explanation: Two-way binding keeps the form inputs in sync with the course object.
Any change in the input fields updates the component property, and any change in the property updates the input field.


------------------------

Features Implemented
Display list of courses

1.View details of selected course

2.Edit course title and description dynamically

3.Add a new course/book

4.Delete a course from the list




Technologies Used
1.Angular (Standalone Components)

2.HTML / CSS

3.TypeScript
----------------------------

Steps to Install and Run the App
Run the following commands in order:


# 1. Install Node.js from https://nodejs.org (LTS version recommended)
#    After installing Node.js, verify:
node -v
npm -v

# 2. Install Angular CLI globally (only needed once on your system)
npm install -g @angular/cli

# 3. Verify Angular CLI installation
ng version

# 4. Navigate to the extracted project folder (replace path as needed)
cd path-to-your-extracted-project

# 5. Install all required dependencies for the project
npm install

# 6. Start the development server
ng serve

# 7. Open the application in your browser at:
#    http://localhost:4200