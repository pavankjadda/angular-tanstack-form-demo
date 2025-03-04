import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

export interface Employee {
	id: number;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	age: number;
}

@Injectable({
	providedIn: 'root',
})
export class EmployeeService {
	baseUrl = 'https://my-json-server.typicode.com/pavankjadda/typicode-data/employees';
	findAllEmployees() {
		return httpResource<Employee[]>(this.baseUrl);
	}

	findById(id: number | string) {
		return httpResource<Employee>(`${this.baseUrl}/${id}`);
	}
}
