import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { OrgEventPageComponent } from './components/organizer/org-event-page/org-event-page.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'meetingInfo', component: MeetingInfoComponent },
  { path: 'rateMeeting', component: RateMeetingComponent },
  { path: 'orgMeetingPage/:eventID', component: OrgEventPageComponent },



  { path: 'tableTemplate', component: TableTemplateComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
