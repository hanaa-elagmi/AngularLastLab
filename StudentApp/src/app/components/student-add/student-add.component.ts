import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-add',
  templateUrl: './student-add.component.html'
})
export class StudentAddComponent {

  student: Student = { id: 0, name: '', age: 0 };

  constructor(private studentService: StudentService, private router: Router) {}

  // THIS METHOD MUST EXIST
  submit() {
    this.studentService.create(this.student).subscribe(() => {
      this.router.navigate(['/students']);
    });
  }
}
