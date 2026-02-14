import { Routes } from '@angular/router';
import { Test1Component } from './main/test1/test1.component';
import { Test2Component } from './main/test2/test2.component';
import { Test3Component } from './main/test3/test3.compoenent';




export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/test1', 
    pathMatch: 'full' 
  },
  
  { 
    path: 'test1', 
    component: Test1Component,
    title: 'Test 1'
  },
  { 
    path: 'test2', 
    component: Test2Component,
    title: 'Test 2'
  },
  { 
    path: 'test3', 
    component: Test3Component,
    title: 'Test 3'
  },

  { 
    path: '**', 
    redirectTo: '/test1' 
  }
];