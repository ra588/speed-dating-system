import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { ShareContactComponent } from './components/user/share-contact/share-contact.component';
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { OrgEventPageComponent } from './components/organizer/org-event-page/org-event-page.component';
import { OrgMeetingPageComponent } from './components/organizer/org-meeting-page/org-meeting-page.component';
import { MyProfileComponent } from './components/user/my-profile/my-profile.component';
import { UserMeetingPageComponent } from './components/user/user-meeting-page/user-meeting-page.component';
import { RegisterComponent } from './components/user/register/register.component'
import { DisplayEventsComponent } from './components/display-events/display-events.component';
import { EventPageComponent } from './components/user/event-page/event-page.component';
import {ParticipantInfoComponent} from "./components/organizer/participant-info/participant-info.component";

const routes: Routes = [
  { path: '', component: LoginComponent },

  { path: 'meetingInfo', component: MeetingInfoComponent },
  { path: 'meetingInfo/:userName/:boolean', component: MeetingInfoComponent },

  { path: 'eventPage', component: EventPageComponent},
  { path: 'eventPage/:userName', component: EventPageComponent},

  { path: 'rateMeeting', component: RateMeetingComponent },
  { path: 'rateMeeting/:userName1/:userName2/:meetingID', component: RateMeetingComponent },

  { path: 'myProfile', component: MyProfileComponent },
  { path: 'myProfile/:userName', component: MyProfileComponent },

  { path: 'shareContact', component: ShareContactComponent },
  { path: 'shareContact/:userName/:eventID', component: ShareContactComponent },

  { path: 'userMeetingPage/:eventID/:userName', component: UserMeetingPageComponent },
  { path: 'orgEventPage/:eventID', component: OrgEventPageComponent },
  { path: 'orgMeetingPage/:meetingID', component: OrgMeetingPageComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'allEvents/:profile', component: DisplayEventsComponent },


  { path: 'participants_info/:meetingID/:userNumber', component: ParticipantInfoComponent },

  { path: 'tableTemplate', component: TableTemplateComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
