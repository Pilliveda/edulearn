import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { CourseList } from './app/course-list/course-list';


bootstrapApplication(App,appConfig)
  .catch((err) => console.error(err));
