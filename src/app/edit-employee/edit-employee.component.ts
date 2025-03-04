import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, inject } from '@angular/core';
import { injectForm, TanStackField } from '@tanstack/angular-form';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-edit-employee',
	imports: [TanStackField],
	templateUrl: './edit-employee.component.html',
	styleUrls: ['./edit-employee.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditEmployeeComponent {
	employeeService = inject(EmployeeService);
	cdr = inject(ChangeDetectorRef);
	employees = this.employeeService.findAllEmployees().value;
	id = Number.parseInt(inject(ActivatedRoute).snapshot.params['id']);

	form = injectForm({
		defaultValues: {
			firstName: '',
			lastName: '',
			email: '',
			phone: '',
			age: 0,
		},
		onSubmit({ value }) {
			// Do something with form data
			console.log(value);
		},
	});

	constructor() {
		effect(() => {
			const employee = this.employees()?.find((employee) => employee.id === this.id);
			if (employee) {
				this.form.setFieldValue('firstName', employee.firstName ?? '');
				this.form.setFieldValue('lastName', employee.lastName ?? '');
				this.form.setFieldValue('email', employee.email ?? '');
				this.form.setFieldValue('phone', employee.phone ?? '');
				this.form.setFieldValue('age', employee.age ?? 0);
				this.cdr.detectChanges();
			}
		});
	}

	handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		event.stopPropagation();
		this.form.handleSubmit();
	}
}
