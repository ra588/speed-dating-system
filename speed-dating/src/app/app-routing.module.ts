import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AllEventsComponent} from "./components/display-events/all-events/all-events.component";
import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { ShareContactComponent } from './components/user/share-contact/share-contact.component';
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { OrgEventPageComponent } from './components/organizer/org-event-page/org-event-page.component';
import {EditEventComponent} from "./components/organizer/edit-event/edit-event.component";
import { OrgMeetingPageComponent } from './components/organizer/org-meeting-page/org-meeting-page.component';
import { MyProfileComponent } from './components/user/my-profile/my-profile.component';
import { UserMeetingPageComponent } from './components/user/user-meeting-page/user-meeting-page.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'meetingInfo', component: MeetingInfoComponent },
  { path: 'rateMeeting', component: RateMeetingComponent },
  { path: 'userMeetingPage/:eventID/:userName', component: UserMeetingPageComponent },
  { path: 'myProfile', component: MyProfileComponent },
  { path: 'shareContact', component: ShareContactComponent },
  { path: 'orgEventPage/:eventID', component: OrgEventPageComponent },
  { path: 'orgMeetingPage/:meetingID', component: OrgMeetingPageComponent },
  { path: 'all-events/:profile', component: AllEventsComponent },
  { path: 'meetingInfo/:userName', component: MeetingInfoComponent },
  { path: 'rateMeeting/:userName1/:userName2', component: RateMeetingComponent },
  { path: 'myProfile/:userName', component: MyProfileComponent },
  { path: 'shareContact/:userName/:eventID', component: ShareContactComponent },

  { path: 'tableTemplate', component: TableTemplateComponent },
  { path: 'edit-event/:eventID', component: EditEventComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
