import { Component } from '@angular/core';
import { CustomerSearchComponent } from '../../shared/components/customer-search/customer-search.component';

@Component({
  selector: 'app-test1',
  standalone: true,
  imports: [CustomerSearchComponent],
  templateUrl: './test1.component.html',
  styleUrl: './test1.component.scss',
})
export class Test1Component {}
