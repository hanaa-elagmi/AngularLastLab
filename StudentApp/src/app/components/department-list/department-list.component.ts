import { Component, inject } from '@angular/core';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-list',
  templateUrl: './department-list.component.html'
})
export class DepartmentListComponent {
  departmentService = inject(DepartmentService);

  departments: Department[] = [];

  ngOnInit(): void {
    this.departmentService.getAll().subscribe(d => this.departments = d);
  }

  deleteDepartment(id: number) {
    this.departmentService.delete(id).subscribe(() => {
      this.departments = this.departments.filter(d => d.id !== id);
    });
  }
}
