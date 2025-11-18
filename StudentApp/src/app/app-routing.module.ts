import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartmentListComponent } from './components/department-list/department-list.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { DepartmentEditComponent } from './components/department-edit/department-edit.component';
import { DepartmentDetailsComponent } from './components/department-details/department-details.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentAddComponent } from './components/student-add/student-add.component';
import { StudentEditComponent } from './components/student-edit/student-edit.component';
import { StudentDetailsComponent } from './components/student-details/student-details.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },

  // Department routes
  { path: 'departments', component: DepartmentListComponent },
  { path: 'departments/add', component: DepartmentAddComponent },
  { path: 'departments/edit/:id', component: DepartmentEditComponent },
  { path: 'departments/details/:id', component: DepartmentDetailsComponent },

  // Student routes
  { path: 'students', component: StudentListComponent },
  { path: 'students/add', component: StudentAddComponent },
  { path: 'students/edit/:id', component: StudentEditComponent },
  { path: 'students/details/:id', component: StudentDetailsComponent },

  { path: '**', redirectTo: '' } // fallback route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
