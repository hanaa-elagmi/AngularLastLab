import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-edit',
  templateUrl: './department-edit.component.html'
})
export class DepartmentEditComponent {
  departmentService = inject(DepartmentService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  department: Department = { id: 0, name: '' };

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.departmentService.getById(id).subscribe(d => this.department = d);
  }

  submit() {
    this.departmentService.update(this.department.id, this.department)
      .subscribe(() => this.router.navigate(['/departments']));
  }
}
