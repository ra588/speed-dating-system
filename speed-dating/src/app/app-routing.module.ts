import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AllEventsComponent} from "./components/display-events/all-events/all-events.component";
import {PersonalEventsComponent} from "./components/display-events/personal-events/personal-events.component";
import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { LoginComponent } from './components/login/login.component';
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { ShareContactComponent } from './components/user/share-contact/share-contact.component';
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { OrgEventPageComponent } from './components/organizer/org-event-page/org-event-page.component';
import {EditEventComponent} from "./components/organizer/edit-event/edit-event.component";

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'meetingInfo', component: MeetingInfoComponent },
  { path: 'rateMeeting', component: RateMeetingComponent },
  { path: 'orgEventPage/:eventID', component: OrgEventPageComponent },
  { path: 'shareContact', component: ShareContactComponent },
  { path: 'all-events/:profile', component: AllEventsComponent },
  { path: 'personal-events/:profile', component: PersonalEventsComponent },
  { path: 'tableTemplate', component: TableTemplateComponent },
  { path: 'edit-event/:eventID', component: EditEventComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
