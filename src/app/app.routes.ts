import { Routes } from '@angular/router';
import { EditEmployeeComponent } from './edit-employee/edit-employee.component';
import { AllEmployeesComponent } from './all-employees/all-employees.component';

export const routes: Routes = [
	{
		path: '',
		component: AllEmployeesComponent,
	},
	{
		path: 'edit/:id',
		component: EditEmployeeComponent,
	},
];
