import { Component, inject } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-all-employees',
	imports: [RouterLink],
	templateUrl: './all-employees.component.html',
	styles: ``,
})
export class AllEmployeesComponent {
	employeeService = inject(EmployeeService);
	employees = this.employeeService.findAllEmployees().value;
}
