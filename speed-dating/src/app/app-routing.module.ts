import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
<<<<<<< HEAD
import { ShareContactComponent } from './components/user/share-contact/share-contact.component';
=======
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
>>>>>>> bfa0e291f7b73dbb64be781da49630c7a5056c3d

const routes: Routes = [
  {path: '', component: LoginComponent},
  {path: 'meetingInfo', component: MeetingInfoComponent},
<<<<<<< HEAD
  {path: 'shareContact', component: ShareContactComponent},
=======
  {path: 'rateMeeting', component: RateMeetingComponent},
>>>>>>> bfa0e291f7b73dbb64be781da49630c7a5056c3d

  
  {path: 'tableTemplate', component: TableTemplateComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
