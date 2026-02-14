import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Customer } from '../models/customer.model';
import { CUSTOMER_MOCK } from '../mocks/customer-mock';

@Injectable({
  providedIn: 'root',
})
export class MockService {
  search(term: string): Observable<any[]> {
    return of(this.filterCustomers(term)).pipe(delay(100));
  }

  filterCustomers(term: string): any[] {
    const searchTerm = term.toLowerCase();
    return CUSTOMER_MOCK.filter(
      (customer: Customer) =>
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.email.toLowerCase().includes(searchTerm) ||
        customer.company.toLowerCase().includes(searchTerm),
    );
  }
}
