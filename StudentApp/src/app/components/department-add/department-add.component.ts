import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-add',
  templateUrl: './department-add.component.html'
})
export class DepartmentAddComponent {
  departmentService = inject(DepartmentService);
  router = inject(Router);

  department: Department = { id: 0, name: '' };

  // this is called by (ngSubmit) in the form
  submit() {
    this.departmentService.create(this.department).subscribe(() => {
      this.router.navigate(['/departments']);
    });
  }
}
