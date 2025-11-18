import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-details',
  templateUrl: './department-details.component.html'
})
export class DepartmentDetailsComponent {
  departmentService = inject(DepartmentService);
  route = inject(ActivatedRoute);

  department?: Department;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.departmentService.getById(id).subscribe(d => this.department = d);
  }
}
