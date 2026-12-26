import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CHeaderComponent } from './comp/c-header/c-header.component';
import { CDashboardComponent } from './comp/c-dashboard/c-dashboard.component';
import { CCourierRegisterComponent } from './comp/c-courier-register/c-courier-register.component';

const routes: Routes = [
  {
    path:'',
    component:CHeaderComponent,
    children:[
      {path:'dashboard',  component:CDashboardComponent},
      {path:'courier-register', component:CCourierRegisterComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourierRoutingModule { }
