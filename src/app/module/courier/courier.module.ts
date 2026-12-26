import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CourierRoutingModule } from './courier-routing.module';
import { CHeaderComponent } from './comp/c-header/c-header.component';
import { CDashboardComponent } from './comp/c-dashboard/c-dashboard.component';
import { CCourierRegisterComponent } from './comp/c-courier-register/c-courier-register.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    CHeaderComponent,
    CDashboardComponent,
    CCourierRegisterComponent
  ],
  imports: [
    CommonModule,
    CourierRoutingModule,
    SharedModule
  ]
})
export class CourierModule { }
