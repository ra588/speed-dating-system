import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';


const routes: Routes = [
  {path: '', component: LoginComponent},
  {path: 'meetingInfo', component: MeetingInfoComponent},


  
  {path: 'tableTemplate', component: TableTemplateComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
