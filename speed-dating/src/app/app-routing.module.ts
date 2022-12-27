import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { OrgMeetingPageComponent } from './components/organizer/org-meeting-page/org-meeting-page.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'meetingInfo/:meetingID', component: MeetingInfoComponent },
  { path: 'rateMeeting', component: RateMeetingComponent },
  { path: 'orgMeetingPage/:eventID', component: OrgMeetingPageComponent },



  { path: 'tableTemplate', component: TableTemplateComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
